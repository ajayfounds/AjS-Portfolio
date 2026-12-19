/* AjayLLM's reading of a case study, used when no model key is set.
   The page is parsed into a brief (title, summary, credits, and each section's
   label, heading, lead and text), and a question is answered by its intent:
   problem, people, role, process, solution, decisions, impact, learnings, or a
   quoted passage. Answers are short sentences built from the page's own words. */

export type Section = { id: string; eyebrow: string; h2: string; lead: string; text: string; items: string[] };
export type Brief = { title: string; summary: string; meta: Record<string, string>; facts: Record<string, string>; sections: Section[] };

export function decode(s: string) {
  return s
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#x27;|&#39;|&rsquo;|&lsquo;/g, "'").replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&hellip;/g, "…").replace(/&mdash;/g, "—").replace(/&ndash;/g, "–").replace(/&rarr;/g, "→")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

const strip = (h: string) =>
  decode(
    h.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<(br|\/p|\/li|\/h[1-6]|\/tr|\/div|\/figcaption|\/summary|\/dd|\/dt)>/gi, "\n")
      .replace(/<(td|th)[^>]*>/gi, " | ")
      .replace(/<[^>]+>/g, " ")
  ).replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{2,}/g, "\n").trim();

const inner = (html: string, cls: string) => {
  const m = html.match(new RegExp(`<(p|h[1-6]|div|span)[^>]*class="[^"]*\\b${cls}\\b[^"]*"[^>]*>([\\s\\S]*?)</\\1>`, "i"));
  return m ? strip(m[2]).replace(/\s+/g, " ").trim() : "";
};

export function buildBrief(html: string): Brief {
  const start = html.indexOf('class="cs__body"');
  let body = start >= 0 ? html.slice(html.indexOf(">", start) + 1) : html;
  const foot = body.search(/<footer[\s>]/i);
  if (foot > 0) body = body.slice(0, foot);
  body = body.replace(/<aside[^>]*class="askllm[\s\S]*?<\/aside>/i, " ");
  // evidence chips and claim tags are labels, not prose
  for (let i = 0; i < 3; i++) body = body.replace(/<span[^>]*class="[^"]*\bap-tags?\b[^"]*"[^>]*>(?:(?!<span)[\s\S])*?<\/span>/gi, " ");
  const facts: Record<string, string> = {};
  for (const m of body.matchAll(/<dt[^>]*>([\s\S]*?)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/gi)) {
    const k = strip(m[1]).replace(/\s+/g, " ").trim(); const v = strip(m[2]).replace(/\s+/g, " ").trim();
    if (k && v && k.length < 40 && v.split(" ").length > 5) facts[k.toLowerCase()] = v;
  }

  const title = inner(body, "cs-title__h");
  const summary = inner(body, "cs-title__lead");
  const meta: Record<string, string> = {};
  for (const m of body.matchAll(/<span[^>]*class="cs-meta__k"[^>]*>([\s\S]*?)<\/span>\s*<span[^>]*class="cs-meta__v"[^>]*>([\s\S]*?)<\/span>/gi)) {
    meta[strip(m[1])] = strip(m[2]).replace(/\s+/g, " ");
  }
  const sections: Section[] = [];
  for (const m of body.matchAll(/<section[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/section>/gi)) {
    const h = m[2];
    const text = strip(h.replace(/<img[^>]*\balt="([^"]*)"[^>]*>/gi, " "));
    const lead = inner(h, "cs-lead") || inner(h, "ap-problem__s") || "";
    // item titles: card headings (…__t / …__title / …__h) and h3s, in page order
    const items = [...h.matchAll(/<(p|h3|h4|span|div)[^>]*class="[^"]*__(?:t|title|h|name)\b[^"]*"[^>]*>([\s\S]*?)<\/\1>|<h3[^>]*>([\s\S]*?)<\/h3>/gi)]
      .map((x) => strip(x[2] ?? x[3] ?? "").replace(/\s+/g, " ").trim())
      .filter((t, i, a) => t.length > 3 && t.length < 140 && a.indexOf(t) === i);
    sections.push({ id: m[1], eyebrow: inner(h, "cs-eyebrow"), h2: inner(h, "cs-h2"), lead, text, items });
  }
  return { title, summary, meta, facts, sections };
}

/* ── answering ──────────────────────────────────────────────────── */
const find = (b: Brief, re: RegExp) =>
  b.sections.find((s) => re.test(`${s.id} ${s.eyebrow}`.toLowerCase())) ?? b.sections.find((s) => re.test(s.h2.toLowerCase()));
const firstSentences = (t: string, n = 2, max = 420) => {
  const parts = t.replace(/\n+/g, " ").match(/[^.!?]+[.!?]+(\s|$)/g) ?? [t];
  let out = parts.slice(0, n).join("").trim();
  if (out.length > max) out = out.slice(0, max).replace(/\s+\S*$/, "") + "…";
  return out;
};
const sentence = (s: string) => { const t = s.trim(); return t && !/[.!?…"”]$/.test(t) ? `${t}.` : t; };
const prose = (s: Section) =>
  s.text.split("\n").map((l) => l.trim()).filter((l) => l !== s.eyebrow && l !== s.h2 && l.split(/\s+/).length >= 8 && /[a-z]/.test(l) && !/^[“"‘]/.test(l));
const body = (s: Section, n = 2) => s.lead || firstSentences(prose(s).join(" "), n);
const list = (xs: string[], n = 4) => xs.slice(0, n).map((x, i) => `${i + 1}. ${sentence(x)}`).join("\n");
const withItems = (label: string, s: Section, n = 4) => {
  const head = `**${label}:** ${sentence(s.h2 || s.eyebrow)}`;
  const its = s.items.filter((x) => x !== s.h2);
  return its.length >= 2 ? `${head} ${s.lead ? s.lead + "\n" : "\n"}${list(its, n)}` : `${head} ${body(s)}`.trim();
};

const STOP = new Set("a an the and or but of to in on for with by at from as is are was were be been it its this that these those what which who whom how why when where do does did your you i me my we our they their them can could would should about into over than then so not no yes any some all more most very just also there here have has had will shall may might".split(" "));
const words = (s: string) => (s.toLowerCase().match(/[a-z0-9₹%+]+/g) ?? []).filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.replace(/(ing|ed|es|s)$/, ""));

function bestSection(b: Brief, q: string) {
  const qs = new Set(words(q));
  let best: Section | null = null, score = 0;
  for (const s of b.sections) {
    const head = new Set(words(`${s.eyebrow} ${s.h2}`)); const all = new Set(words(s.text));
    let sc = 0; qs.forEach((w) => { if (head.has(w)) sc += 3; else if (all.has(w)) sc += 1; });
    if (sc > score) { score = sc; best = s; }
  }
  return score >= 2 ? best : null;
}

export function answerFromBrief(b: Brief, question: string, quote: string): string {
  const q = question.toLowerCase();
  const name = b.title.split(/[:—–]/)[0].trim() || "this project";
  const problem = find(b, /problem|overview|pain|scope|why it matter|still a problem/);
  const people = find(b, /user|persona|people|who it|audience/);
  const impact = find(b, /impact|measur|outcome|metric|result|worked/);
  const decisions = find(b, /decision|trade-?off/);
  const solution = find(b, /solution|concept|flow|redesign|design|screen/);
  const reflect = find(b, /reflect|learn|next|risk|wrong/);
  const out: string[] = [];

  if (quote) {
    const sec = b.sections.find((s) => s.text.toLowerCase().includes(quote.toLowerCase().slice(0, 50)));
    if (sec) {
      out.push(`That line is from “${sec.eyebrow || sec.h2}”, where the point is: ${sentence(sec.h2)}`);
      const para = sec.text.split("\n").find((l) => l.toLowerCase().includes(quote.toLowerCase().slice(0, 30)) && l.length > quote.length + 20);
      if (para) out.push(firstSentences(para, 3));
      return out.join("\n\n");
    }
  }

  const wantsProblem = /problem|why|pain|issue|challenge|solv|goal|about|summar|overview|tl;?dr|what is this|what's this/.test(q);
  const wantsPeople = /who|whom|user|persona|people|audience|customer|for whom/.test(q);
  const wantsRole = /role|team|solo|timeline|how long|duration|tools?|skills?|did you do|your part|responsib/.test(q);
  const wantsProcess = /process|approach|method|research|steps|how did you|workflow/.test(q);
  const wantsSolution = /solution|design(ed)?|built|feature|screen|flow|concept|what did you make|how does it work/.test(q);
  const wantsDecisions = /decision|trade|choose|chose|why did you|option|alternative/.test(q);
  const wantsImpact = /impact|metric|result|outcome|measure|success|kpi|north star|work(ed)?\?|number/.test(q);
  const wantsLearn = /learn|reflect|differently|next|wrong|improve|mistake|risk/.test(q);

  if (wantsRole) {
    const m = b.meta;
    const bits = [m.Role && `I was the ${m.Role.toLowerCase().startsWith("product") ? m.Role : m.Role}`, m.Team && (/solo/i.test(m.Team) ? "working solo" : `with ${m.Team}`), m.Timeline && `over ${m.Timeline}`].filter(Boolean);
    if (bits.length) out.push(sentence(bits.join(", ")));
    const skills = m.Skills || m.Focus || m.Tools;
    if (skills) out.push(`The work covered ${skills.replace(/ · /g, ", ").toLowerCase()}.`);
  }
  if (wantsProblem || (!out.length && !wantsPeople && !wantsSolution && !wantsDecisions && !wantsImpact && !wantsLearn && !wantsProcess)) {
    if (problem) out.push(`**The problem:** ${sentence(problem.h2)} ${body(problem)}`.trim());
    else if (b.summary) out.push(firstSentences(b.summary, 3));
  }
  if (wantsPeople) {
    const who = b.facts["who it's for"] || b.facts["who it’s for"] || b.facts["users"] || b.facts["audience"];
    if (who) out.push(`**Who it's for:** ${sentence(who)}${b.facts["job to be done"] ? ` **Job to be done:** ${b.facts["job to be done"]}` : ""}`);
    else if (people) {
      const names = people.items.filter((x) => x !== people.h2 && x.split(" ").length <= 6);
      out.push(`**Who it's for:** ${sentence(people.h2)} ${body(people)}`.trim() + (names.length >= 2 ? `\nThe people: ${names.slice(0, 5).join(", ")}.` : ""));
    }
    else if (b.summary) out.push(`**Who it's for:** ${firstSentences(b.summary, 2)}`);
  }
  if (wantsProcess) {
    const steps = b.sections.map((s) => s.eyebrow).filter(Boolean);
    if (steps.length) out.push(`**How I worked:** ${steps.slice(0, 9).join(" → ")}.`);
  }
  if (wantsSolution && solution) out.push(`**What I designed:** ${sentence(solution.h2)} ${body(solution)}`.trim());
  if (wantsImpact && (b.facts["north star"] || b.facts["north star metric"])) out.push(`**North Star:** ${sentence(b.facts["north star"] || b.facts["north star metric"])}`);
  if (wantsDecisions && decisions) out.push(withItems("The key decisions", decisions, 5));
  if (wantsImpact && impact) out.push(withItems("How it's measured", impact, 5));
  if (wantsLearn && reflect) out.push(`${sentence(reflect.h2)} ${body(reflect)}`.trim());

  if (!out.length) {
    const s = bestSection(b, question);
    if (s) out.push(`${sentence(s.h2 || s.eyebrow)} ${body(s)}`.trim());
  }
  if (!out.length) {
    return `I couldn't find that in the ${name} case study. Try asking about the problem, who it's for, my role, the key decisions, or how impact is measured.`;
  }
  return out.join("\n\n");
}

/* The sections an answer draws on, so the panel can show what it looked at */
export function sourcesFor(b: Brief, question: string, quote: string): { id: string; label: string }[] {
  const q = question.toLowerCase();
  const picks: (Section | undefined)[] = [];
  if (quote) picks.push(b.sections.find((s) => s.text.toLowerCase().includes(quote.toLowerCase().slice(0, 50))));
  if (/problem|why|pain|issue|challenge|solv|goal|about|summar|overview/.test(q)) picks.push(find(b, /problem|overview|pain|scope|why it matter/));
  if (/who|whom|user|persona|people|audience|customer/.test(q)) picks.push(find(b, /user|persona|people|who it|audience/) ?? find(b, /problem|overview|scope/));
  if (/solution|design(ed)?|built|feature|screen|flow|concept|how does it work/.test(q)) picks.push(find(b, /solution|concept|flow|redesign|screen/));
  if (/decision|trade|choose|chose|option|alternative/.test(q)) picks.push(find(b, /decision|trade-?off/));
  if (/impact|metric|result|outcome|measure|success|kpi|north star/.test(q)) picks.push(find(b, /impact|measur|outcome|metric|result/));
  if (/learn|reflect|differently|next|wrong|improve|mistake|risk/.test(q)) picks.push(find(b, /reflect|learn|next|risk|wrong/));
  if (/process|approach|method|research|steps/.test(q)) picks.push(find(b, /research|process|approach|journey/));
  if (!picks.some(Boolean)) picks.push(bestSection(b, question) ?? undefined);
  const seen = new Set<string>();
  return picks
    .filter((s): s is Section => !!s && !seen.has(s.id) && !!seen.add(s.id))
    .slice(0, 3)
    .map((s) => ({ id: s.id, label: (s.eyebrow || s.h2).replace(/\s+/g, " ").slice(0, 48) }));
}
