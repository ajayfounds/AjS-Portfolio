"use client";

/**
 * The "Thinking / Thought for Ns" trail in AjayLLM.
 * Adapted from AI Reasoning by @kokonutui (https://kokonutui.com, MIT,
 * https://github.com/kokonut-labs/kokonutui). Ported to framer-motion and
 * plain CSS (.ar-*), with the site's ink and the page's accent in place of
 * the teal gradients. Steps are only what AjayLLM really did: read the page,
 * then pull the sections the answer comes from. No invented thoughts.
 */

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import ThinkingOrb from "./ThinkingOrb";

export type ReasoningSource = { id: string; label: string };
export type ReasoningStep = { id: string; kind: "search" | "read"; text: string; sources?: ReasoningSource[] };

const EASE = [0.23, 1, 0.32, 1] as const;
// long enough for the orb to sweep to the accent and swirl away
const FOLD_DELAY = 1100;

function useSeconds(streaming: boolean) {
  const started = useRef<number | null>(streaming ? performance.now() : null);
  const [now, setNow] = useState(0);
  const [frozen, setFrozen] = useState<number | undefined>(undefined);
  useEffect(() => {
    if (!streaming) {
      if (started.current !== null) { setFrozen((performance.now() - started.current) / 1000); started.current = null; }
      return;
    }
    started.current ??= performance.now();
    setFrozen(undefined);
    const t = setInterval(() => setNow(performance.now()), 200);
    return () => clearInterval(t);
  }, [streaming]);
  if (streaming && started.current !== null) return Math.max(0, (now - started.current) / 1000);
  return frozen;
}

function useFold(streaming: boolean) {
  const [doneAtMount] = useState(!streaming);
  const [open, setOpen] = useState(streaming);
  const [answered, setAnswered] = useState(!streaming);
  useEffect(() => {
    if (streaming) { setOpen(true); setAnswered(false); return; }
    if (answered) return;
    const t = setTimeout(() => { setOpen(false); setAnswered(true); }, FOLD_DELAY);
    return () => clearTimeout(t);
  }, [streaming, answered]);
  return { doneAtMount, open, setOpen, answered };
}

export default function AskReasoning({ steps, streaming, answer }: { steps: ReasoningStep[]; streaming: boolean; answer?: ReactNode }) {
  const bodyId = useId();
  const seconds = useSeconds(streaming);
  const { doneAtMount, open, setOpen, answered } = useFold(streaming);
  const lookups = steps.filter((s) => s.kind === "search").length;
  const secs = seconds === undefined ? undefined : Math.max(1, Math.round(seconds));
  const summary = secs === undefined ? "Thought" : `Thought for ${secs}s`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="ar" data-state={streaming ? "streaming" : "done"}>
        <div className="ar__top">
          {/* the orb is the thinking state; it resolves and leaves before the answer shows */}
          <AnimatePresence initial={false}>
            {!answered && !doneAtMount && (
              <motion.div
                className="ar__orbBox" key="orb"
                initial={{ opacity: 0, width: 0, marginRight: 0 }}
                animate={{ opacity: 1, width: 56, marginRight: 12 }}
                exit={{ opacity: 0, width: 0, marginRight: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <ThinkingOrb active={streaming} />
              </motion.div>
            )}
          </AnimatePresence>
        <div className="ar__main">
          <button
            type="button" className="ar__head" aria-controls={bodyId} aria-expanded={open}
            disabled={streaming} onClick={() => setOpen((o) => !o)}
          >
            {answered && <Glyph streaming={false} />}
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={streaming ? "thinking" : "thought"}
                className={`ar__label${streaming ? " is-live" : ""}`}
                initial={{ opacity: 0, y: 4, filter: "blur(2px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -4, filter: "blur(2px)" }}
                transition={{ duration: 0.2, ease: EASE }}
              >
                {streaming ? <Shimmer>Thinking</Shimmer> : summary}
              </motion.span>
            </AnimatePresence>
            {streaming && seconds !== undefined && <span className="ar__secs">{Math.floor(seconds)}s</span>}
            {!streaming && lookups > 0 && <span className="ar__meta">· {lookups} {lookups === 1 ? "lookup" : "lookups"}</span>}
            {!streaming && (
              <svg className={`ar__chev${open ? " is-open" : ""}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
            )}
          </button>

          <AnimatePresence initial={false}>
            {open && steps.length > 0 && (
              <motion.div
                id={bodyId} className="ar__body"
                initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <ol className="ar__steps">
                  {steps.map((step, i) => (
                    <Step key={step.id} step={step} isLast={i === steps.length - 1} live={streaming && i === steps.length - 1} still={doneAtMount} />
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        </div>

        <AnimatePresence>
          {answered && answer && (
            <motion.div
              className="ar__answer"
              initial={doneAtMount ? false : { opacity: 0, filter: "blur(4px)", y: 4 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 0.4, ease: EASE, delay: 0.1 }}
            >
              {answer}
            </motion.div>
          )}
        </AnimatePresence>
        <p className="sr-only" aria-live="polite">{streaming ? "Thinking" : summary}</p>
      </div>
    </MotionConfig>
  );
}

const SPARK = "M8 0C8.5 4.4 11.6 7.5 16 8C11.6 8.5 8.5 11.6 8 16C7.5 11.6 4.4 8.5 0 8C4.4 7.5 7.5 4.4 8 0Z";

/* A four-point spark: turns a quarter at a time while thinking, rests grey when done */
function Glyph({ streaming }: { streaming: boolean }) {
  return (
    <span className="ar__glyph" aria-hidden="true">
      <motion.svg
        viewBox="0 0 16 16" width="15" height="15"
        animate={streaming ? { rotate: [0, 45, 90], scale: [1, 0.8, 1] } : { rotate: 0, scale: 1 }}
        transition={streaming ? { duration: 0.7, ease: [0.65, 0, 0.35, 1], repeat: Infinity, repeatDelay: 0.45 } : { duration: 0.3, ease: EASE }}
      >
        <path d={SPARK} className={`ar__spark${streaming ? " is-live" : ""}`} />
      </motion.svg>
      {streaming && (
        <motion.svg
          className="ar__wink" viewBox="0 0 16 16"
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1, 0.4] }}
          transition={{ duration: 1.15, ease: "easeInOut", repeat: Infinity, delay: 0.35 }}
        >
          <path d={SPARK} fill="currentColor" />
        </motion.svg>
      )}
    </span>
  );
}

const Icon = ({ kind }: { kind: ReasoningStep["kind"] }) =>
  kind === "search" ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>
  );

const VERBS = { search: ["Found", "Looking for"], read: ["Read", "Reading"] } as const;

function Step({ step, live, isLast, still }: { step: ReasoningStep; live: boolean; isLast: boolean; still: boolean }) {
  return (
    <motion.li
      className="ar__step" data-state={live ? "live" : "done"}
      initial={still ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
    >
      {!isLast && (
        <motion.span
          className="ar__thread" aria-hidden="true"
          initial={still ? false : { scaleY: 0 }} animate={{ scaleY: 1 }}
          transition={{ duration: 0.35, ease: EASE }}
        />
      )}
      <span className="ar__node">
        {live && <motion.span className="ar__orbit" aria-hidden="true" animate={{ rotate: 360 }} transition={{ duration: 0.9, ease: "linear", repeat: Infinity }} />}
        <span className={`ar__icon${live ? " is-live" : ""}`}><Icon kind={step.kind} /></span>
      </span>
      <div className="ar__text">
        <p className="ar__line">
          <span className="ar__verb">{VERBS[step.kind][live ? 1 : 0]}</span>
          <span className="ar__what">{live ? <Shimmer>{step.text}</Shimmer> : step.text}</span>
        </p>
        {step.sources && step.sources.length > 0 && !live && (
          <div className="ar__chips">
            {step.sources.map((s, i) => (
              <motion.a
                key={s.id} href={`#${s.id}`} className="ar__chip"
                initial={still ? false : { opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: EASE, delay: i * 0.05 }}
              >
                <span className="ar__dot" aria-hidden="true" />
                {s.label}
              </motion.a>
            ))}
          </div>
        )}
      </div>
    </motion.li>
  );
}

/* A light that sweeps across live text; off for reduced motion */
function Shimmer({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = el.animate([{ backgroundPosition: "100% 0" }, { backgroundPosition: "0% 0" }], { duration: 1600, iterations: Infinity, easing: "linear" });
    return () => a.cancel();
  }, []);
  return <span className="ar__shimmer" ref={ref}>{children}</span>;
}
