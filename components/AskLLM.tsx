"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import AskReasoning, { type ReasoningSource, type ReasoningStep } from "./AskReasoning";
import StreamingMessage from "./StreamingMessage";

/* AjayLLM: a side panel on every case study that answers questions from the
   page itself. Select any passage, or hover a heading, and an "Ask AjayLLM"
   tag appears; it opens the panel with that passage quoted. */

type Msg = { role: "user" | "assistant"; content: string; quote?: string; steps?: ReasoningStep[]; thinking?: boolean; done?: boolean };

const wait = (ms: number) => new Promise((r) => setTimeout(r, Math.max(0, ms)));
type Tag = { x: number; y: number; text: string } | null;

const Spark = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
    <circle cx="12" cy="12" r="2.2" fill="var(--askllm-bg, #f4f4f4)" />
  </svg>
);

function pageTitle() {
  // the project's name: the first part of the document title ("CredCare — …")
  const t = document.title.split(/\s[\u2014\u2013|·-]\s/)[0].trim();
  if (t && t.length <= 40) return t;
  const h = document.querySelector(".cs-title__h")?.textContent?.trim() ?? "this project";
  return h.split(/[:\u2014\u2013|·]/)[0].trim();
}

export default function AskLLM() {
  const path = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [quote, setQuote] = useState("");
  const [busy, setBusy] = useState(false);
  const [tag, setTag] = useState<Tag>(null);
  const [title, setTitle] = useState("this project");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const panelRef = useRef<HTMLElement>(null);
  // keep the closed panel out of the tab order
  useEffect(() => { panelRef.current?.toggleAttribute("inert", !open); }, [open]);

  useEffect(() => { setTitle(pageTitle()); setMsgs([]); setQuote(""); }, [path]);

  // the page makes room for the panel on wide screens
  useEffect(() => {
    document.documentElement.classList.toggle("askllm-open", open);
    if (open) setTimeout(() => inputRef.current?.focus(), 320);
    return () => document.documentElement.classList.remove("askllm-open");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setTag(null); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight }); }, [msgs]);

  // "Ask AjayLLM" on a text selection inside the case study
  useEffect(() => {
    const body = () => document.querySelector(".cs__body");
    const onUp = () => {
      setTimeout(() => {
        const sel = window.getSelection();
        const text = sel?.toString().replace(/\s+/g, " ").trim() ?? "";
        if (!sel || sel.rangeCount === 0 || text.length < 3 || text.length > 600) return;
        const node = sel.anchorNode instanceof Element ? sel.anchorNode : sel.anchorNode?.parentElement;
        if (!node || !body()?.contains(node) || node.closest(".askllm")) return;
        const r = sel.getRangeAt(0).getBoundingClientRect();
        setTag({ x: r.left, y: r.top, text });
      }, 0);
    };
    // and on a heading the pointer rests on
    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element)?.closest?.(".cs__body :is(.cs-eyebrow, .cs-h2, .cs-h3, h2, h3)") as HTMLElement | null;
      if (!el || el.closest(".askllm")) return;
      const sel = window.getSelection();
      if (sel && sel.toString().trim()) return;
      const r = el.getBoundingClientRect();
      setTag({ x: r.left, y: r.top, text: el.textContent?.replace(/\s+/g, " ").trim() ?? "" });
    };
    const onScroll = () => setTag(null);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("keyup", onUp);
    document.addEventListener("mouseover", onOver);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("keyup", onUp);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const ask = useCallback(async (question: string) => {
    const q = question.trim();
    if (!q || busy) return;
    const history = msgs.map(({ role, content }) => ({ role, content }));
    const sent: Msg = { role: "user", content: q, quote: quote || undefined };
    // the trail shows what really happens: read the page, then pull the sections that answer it
    const read: ReasoningStep = { id: "read", kind: "read", text: `the ${title} case study` };
    setMsgs((m) => [...m, sent, { role: "assistant", content: "", steps: [read], thinking: true }]);
    setInput(""); setQuote(""); setBusy(true);
    const ctrl = new AbortController(); abortRef.current = ctrl;
    const patch = (f: (x: Msg) => Msg) => setMsgs((m) => { const c = [...m]; c[c.length - 1] = f(c[c.length - 1]); return c; });
    const t0 = performance.now();
    let sources: ReasoningSource[] = [];
    let tFind = 0, released = false;
    // each step stays visible long enough to read, even when the answer is instant
    const release = async () => {
      if (released) return; released = true;
      await wait(700 - (performance.now() - tFind));
      const n = sources.length;
      patch((x) => ({
        ...x, thinking: false,
        steps: [read, { id: "find", kind: "search", text: n ? `${n} ${n === 1 ? "section" : "sections"} that answer this` : "the closest passage on this page", sources }]
      }));
    };
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path, question: q, quote: sent.quote, history }),
        signal: ctrl.signal
      });
      try { sources = JSON.parse(decodeURIComponent(res.headers.get("x-ajayllm-sources") ?? "[]")); } catch { sources = []; }
      await wait(650 - (performance.now() - t0));
      tFind = performance.now();
      patch((x) => ({ ...x, steps: [read, { id: "find", kind: "search", text: "the parts that answer this" }] }));
      if (!res.body) throw new Error("no body");
      const reader = res.body.getReader(); const dec = new TextDecoder();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = dec.decode(value, { stream: true });
        if (!released) await release();
        setMsgs((m) => { const c = [...m]; c[c.length - 1] = { ...c[c.length - 1], content: c[c.length - 1].content + chunk }; return c; });
      }
      if (!released) await release();
    } catch (e) {
      if ((e as Error).name !== "AbortError") {
        patch((x) => ({ ...x, thinking: false, content: "I couldn't reach the server. Check your connection and try again." }));
      }
    } finally {
      patch((x) => ({ ...x, done: true }));
      setBusy(false); abortRef.current = null;
    }
  }, [busy, msgs, path, quote, title]);

  const reset = () => { abortRef.current?.abort(); setMsgs([]); setQuote(""); setInput(""); setBusy(false); };

  const fromTag = () => {
    if (!tag) return;
    setQuote(tag.text); setTag(null); setOpen(true);
    window.getSelection()?.removeAllRanges();
  };

  const suggestions = [
    `What was your role in ${title}?`,
    `What was the design process for ${title}?`,
    "What problem were you solving, and for whom?"
  ];

  return (
    <>
      {!open && (
        <button className="askllm-launch" type="button" onClick={() => setOpen(true)} aria-label="Ask AjayLLM about this project">
          <Spark size={20} />
        </button>
      )}

      {tag && (
        <button
          className="askllm-tag" type="button"
          style={{ left: Math.max(8, tag.x), top: Math.max(8, tag.y - 40) }}
          onMouseDown={(e) => e.preventDefault()}
          onClick={fromTag}
        >
          <Spark size={14} /> Ask AjayLLM
        </button>
      )}

      <aside className={`askllm${open ? " is-open" : ""}`} aria-label="AjayLLM" data-lenis-prevent="" aria-hidden={!open} ref={panelRef}>
        <header className="askllm__head">
          <p className="askllm__name">AjayLLM</p>
          <div className="askllm__tools">
            <button type="button" onClick={reset} aria-label="Reset chat">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
            </button>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </div>
        </header>

        <div className="askllm__list" ref={listRef}>
          {msgs.length === 0 ? (
            <div className="askllm__empty">
              <p className="askllm__hello">Hey there, I&rsquo;m AjayLLM.</p>
              <p className="askllm__sub">Ask me anything about {title}. I answer from this case study.</p>
              <ul className="askllm__sugg">
                {suggestions.map((s) => (
                  <li key={s}><button type="button" onClick={() => ask(s)}><span aria-hidden="true">↳</span>{s}</button></li>
                ))}
              </ul>
            </div>
          ) : (
            msgs.map((m, i) => (
              <div key={i} className={`askllm__msg askllm__msg--${m.role}`}>
                {m.quote && <p className="askllm__q">&ldquo;{m.quote}&rdquo;</p>}
                {m.role === "assistant"
                  ? m.steps
                    ? <AskReasoning steps={m.steps} streaming={!!m.thinking} answer={m.content ? <StreamingMessage content={m.content} streaming={!m.done} /> : undefined} />
                    : <StreamingMessage content={m.content} />
                  : <p>{m.content}</p>}
              </div>
            ))
          )}
        </div>

        <form className="askllm__form" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
          {quote && (
            <div className="askllm__chip">
              <span aria-hidden="true">&ldquo;</span>
              <span className="askllm__chipText">{quote}</span>
              <button type="button" onClick={() => setQuote("")} aria-label="Remove quote">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>
          )}
          <div className="askllm__field">
            <textarea
              ref={inputRef} rows={1} value={input} maxLength={1200}
              placeholder={quote ? "Ask about this quote…" : "Ask about this project…"}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(input); } }}
              aria-label="Your question"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
            </button>
          </div>
          <p className="askllm__note">Answers come from this case study and can be imperfect.</p>
        </form>
      </aside>
    </>
  );
}
