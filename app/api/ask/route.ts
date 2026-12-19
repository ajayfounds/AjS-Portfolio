import Anthropic from "@anthropic-ai/sdk";
import { buildBrief, answerFromBrief, sourcesFor, type Brief } from "@/lib/askBrief";

// AjayLLM: answers a visitor's question about one case study, grounded only on
// that page. The browser sends just the page path, the question, an optional
// quoted passage and the short chat history; the server reads the page text
// itself, so this endpoint can't be used as a general-purpose chatbot.
//
// Needs ANTHROPIC_API_KEY in the deployment's environment (Vercel → Settings →
// Environment Variables). Without it, the panel shows a friendly notice.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODEL = "claude-opus-5-5";
const MAX_Q = 1200;          // characters per user message
const MAX_QUOTE = 800;       // characters of quoted text
const MAX_TURNS = 10;        // history kept per request
const PAGE_TTL = 10 * 60e3;  // re-read a page's text every 10 minutes

type Turn = { role: "user" | "assistant"; content: string };
type Body = { path?: string; question?: string; quote?: string; history?: Turn[] };

/* ── page text, read from our own rendered HTML ─────────────────── */
const pageCache = new Map<string, { at: number; title: string; text: string; brief: Brief }>();

function decode(s: string) {
  return s
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#x27;|&#39;|&rsquo;|&lsquo;/g, "'").replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&hellip;/g, "…").replace(/&mdash;/g, "—").replace(/&ndash;/g, "–").replace(/&rarr;/g, "→")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function htmlToText(html: string) {
  // keep only the case study body, then keep image descriptions as text
  const start = html.indexOf('class="cs__body"');
  let body = start >= 0 ? html.slice(html.indexOf(">", start) + 1) : html;
  const foot = body.search(/<footer[\s>]/i);
  if (foot > 0) body = body.slice(0, foot);
  // the assistant panel is part of the page; leave it out
  body = body.replace(/<aside[^>]*class="askllm[\s\S]*?<\/aside>/i, " ");
  return decode(
    body
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<img[^>]*\balt="([^"]*)"[^>]*>/gi, " [Image: $1] ")
      .replace(/<span[^>]*class="cs-meta__(?:k|v)"[^>]*>/gi, "\n")
      .replace(/<(br|\/p|\/li|\/h[1-6]|\/tr|\/div|\/figcaption|\/summary)>/gi, "\n")
      .replace(/<(td|th)[^>]*>/gi, " | ")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .trim()
    .slice(0, 120_000);
}

async function readPage(origin: string, path: string) {
  const hit = pageCache.get(path);
  if (hit && Date.now() - hit.at < PAGE_TTL) return hit;
  const res = await fetch(new URL(path, origin), { headers: { "x-ajayllm": "1" }, cache: "no-store" });
  if (!res.ok) throw new Error(`page ${res.status}`);
  const html = await res.text();
  const title = decode((html.match(/<h1[^>]*class="cs-title__h"[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "").replace(/<[^>]+>/g, "").trim());
  const entry = { at: Date.now(), title, text: htmlToText(html), brief: buildBrief(html) };
  pageCache.set(path, entry);
  return entry;
}

/* ── a light per-visitor rate limit (best effort, per server instance) ─ */
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60e3);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 12;
}


/* ── no-key mode: pick the passages of the page that best answer the question ── */
const STOP = new Set("a an the and or but of to in on for with by at from as is are was were be been it its this that these those what which who whom how why when where do does did your you i me my we our they their them can could would should about into over than then so not no yes any some all more most very just also there here have has had will shall may might".split(" "));
const stem = (w: string) => w.replace(/(ing|ed|es|s|ly)$/i, "");
const words = (s: string) => (s.toLowerCase().match(/[a-z0-9₹%+.-]+/g) ?? []).map((w) => w.replace(/[.-]+$/, "")).filter((w) => w.length > 2 && !STOP.has(w)).map(stem);

function fromPage(text: string, question: string, quote: string) {
  const lines = text.split("\n").map((l) => l.replace(/\[Image: [^\]]*\]/g, "").replace(/\s*\|\s*/g, " · ").replace(/\s+/g, " ").trim()).filter(Boolean);
  const META = /^(Role|Timeline|Team|Skills|Platform|Platforms|Focus|Tools|Type|Client type|Scope|Duration)$/i;
  const meta: string[] = [];
  const passages: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (META.test(l) && lines[i + 1]) { meta.push(`${l}: ${lines[i + 1]}`); i++; continue; }
    if (l.length >= 50) passages.push(l);
  }
  const lead = passages[0] ?? "";
  const qText = `${question} ${quote}`.toLowerCase();
  if (/\b(role|team|solo|timeline|how long|duration|tools?|skills?)\b/.test(qText) && meta.length) {
    return `${meta.map((m) => `- ${m}`).join("\n")}${lead ? `\n\n${lead}` : ""}`;
  }
  const q = words(`${question} ${quote}`);
  if (!q.length) return "Ask me about a part of this case study, like the problem, the users, a decision or the screens.";
  const qs = new Set(q);
  const seen = new Set<string>();
  const scored = passages.map((p, i) => {
    const w = words(p); const set = new Set(w);
    let hit = 0; qs.forEach((t) => { if (set.has(t)) hit++; });
    const quoteHit = quote && p.toLowerCase().includes(quote.toLowerCase().slice(0, 40)) ? 4 : 0;
    return { p, i, s: hit / Math.sqrt(qs.size) + quoteHit + (hit ? Math.min(1, p.length / 160) * 0.6 : 0) };
  }).filter((x) => x.s >= 0.7).sort((a, b) => b.s - a.s).filter((x) => {
    const key = x.p.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 60);
    if (seen.has(key)) return false; seen.add(key); return true;
  });
  if (!scored.length) return "This case study doesn't cover that directly. Try asking about the problem, the people I designed for, a decision, or one of the screens.";
  const picked = scored.slice(0, 3).sort((a, b) => a.i - b.i).map((x) => (x.p.length > 420 ? x.p.slice(0, 417).replace(/\s+\S*$/, "") + "…" : x.p));
  return picked.length === 1 ? picked[0] : picked.map((p) => `- ${p}`).join("\n");
}

const SYSTEM = `You are AjayLLM, the assistant on Ajay Srivastava's design portfolio. Ajay is a product designer in Noida, India.
You answer visitors' questions about ONE case study, using only the case study text given below. Speak as Ajay, in the first person ("I designed…").

Rules:
- Ground every answer in the case study text. Never invent metrics, outcomes, dates, quotes, team members or results. If the page doesn't say, reply that the case study doesn't cover it, and offer what it does say.
- Keep the page's own honesty: if it calls something a hypothesis, an assumption, an estimate or "not measured", say so.
- Be short and plain: 2 to 5 sentences, or a few short bullets for a process. No headings, no emojis, no hype words.
- Light markdown is fine: **bold** for the one key phrase, and "- " or "1. " lists. Nothing else.
- If the visitor quotes a passage, explain that passage in the context of the case study.
- For anything unrelated to this case study or Ajay's design work, politely steer back to the case study.
- For hiring or contact questions, point to the contact links on the site.`;

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return new Response("Bad request", { status: 400 });
  }

  const path = typeof body.path === "string" ? body.path : "";
  const question = (body.question ?? "").toString().trim().slice(0, MAX_Q);
  const quote = (body.quote ?? "").toString().trim().slice(0, MAX_QUOTE);
  if (!/^\/work\/[a-z0-9-]+\/?$/.test(path) || !question) return new Response("Bad request", { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return new Response("You're asking quickly. Give it a minute and try again.", { status: 429 });

  let page: { title: string; text: string; brief: Brief };
  try {
    page = await readPage(new URL(req.url).origin, path);
  } catch {
    return new Response("I couldn't read this case study just now. Try again in a moment.", { status: 502 });
  }

  // the sections the answer draws on, shown as chips in the panel
  const sources = encodeURIComponent(JSON.stringify(sourcesFor(page.brief, question, quote)));
  const TEXT = { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" };

  // no model key on this deployment: answer from the page itself
  if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) {
    return new Response(answerFromBrief(page.brief, question, quote), { headers: { ...TEXT, "X-AjayLLM-Sources": sources } });
  }

  const history: Anthropic.Beta.BetaMessageParam[] = (Array.isArray(body.history) ? body.history : [])
    .filter((t) => (t?.role === "user" || t?.role === "assistant") && typeof t.content === "string" && t.content.trim())
    .slice(-MAX_TURNS)
    .map((t) => ({ role: t.role, content: t.content.slice(0, 4000) }));
  while (history.length && history[0].role !== "user") history.shift();

  const ask = quote ? `About this passage from the case study:\n"""${quote}"""\n\n${question}` : question;
  const client = new Anthropic();

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const s = client.beta.messages.stream({
          model: MODEL,
          max_tokens: 2000,
          output_config: { effort: "low" },
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          system: [
            { type: "text", text: SYSTEM },
            // the page text is the stable, cacheable part of every request
            {
              type: "text",
              text: `Case study: ${page.title || path}\nURL path: ${path}\n\n<case_study>\n${page.text}\n</case_study>`,
              cache_control: { type: "ephemeral" }
            }
          ],
          messages: [...history, { role: "user", content: ask }]
        });
        for await (const event of s) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await s.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(encoder.encode("\n\nI can't help with that one. Ask me about the case study instead."));
        }
      } catch (err) {
        const msg =
          err instanceof Anthropic.AuthenticationError
            ? "AjayLLM's API key isn't valid. Ajay needs to update it."
            : err instanceof Anthropic.RateLimitError
              ? "AjayLLM is busy right now. Try again in a minute."
              : "Something went wrong on my side. Try again in a moment.";
        controller.enqueue(encoder.encode(msg));
      } finally {
        controller.close();
      }
    }
  });

  return new Response(stream, { headers: { ...TEXT, "X-AjayLLM-Sources": sources } });
}
