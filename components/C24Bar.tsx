"use client";

import { useEffect, useRef, useState } from "react";

type Seg = { pct: number; label: string; tone: "in" | "above" | "below" };

// Outcome split for the Cars24 case study. Wipes in once, left to right, the
// first time it is on screen, so the 40% lands last. Visible without JS.
export default function C24Bar({ segs }: { segs: Seg[] }) {
  // observe the figure, not the clipped track: Chrome counts the target's own
  // clip-path, so a fully clipped track never reports as visible
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"static" | "armed" | "in">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setState("armed");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setState("in");
        io.disconnect();
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="c24-bar" data-state={state} ref={ref}>
      <div className="c24-bar__track" role="img" aria-label={segs.map((s) => `${s.pct}% ${s.label.toLowerCase()}`).join(", ")}>
        {segs.map((s) => (
          <span key={s.label} className={`c24-bar__seg c24-bar__seg--${s.tone}`} style={{ flexBasis: `${s.pct}%` }}>
            {s.pct}%
          </span>
        ))}
      </div>
      <div className="c24-bar__keys" aria-hidden>
        {segs.map((s) => (
          <span key={s.label} className={s.tone === "below" ? "is-strong" : undefined} style={{ flexBasis: `${s.pct}%` }}>
            {s.label}
          </span>
        ))}
      </div>
    </figure>
  );
}
