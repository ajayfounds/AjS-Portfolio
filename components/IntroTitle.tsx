"use client";

import { useEffect, useRef } from "react";

// The intro wordmark, in polished chrome. The letters settle in out of a blur,
// horizontal slices of the word glitch sideways while they do, a thin anamorphic
// flare draws across the middle and a glint runs over the metal. After that the
// word only re-glitches for a moment every few seconds, so it stays alive
// without asking for attention.
export default function IntroTitle({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const burst = (len: number) => {
      el.classList.add("is-glitch");
      timers.push(window.setTimeout(() => el.classList.remove("is-glitch"), len));
    };
    timers.push(window.setTimeout(() => burst(1100), 250)); // while the letters assemble
    const loop = window.setInterval(() => burst(520), 7600);
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(loop);
    };
  }, []);

  const letters = Array.from(text);

  return (
    <h1 ref={ref} className="hzt brandmark" aria-label={text}>
      <span className="hzt__rays" aria-hidden />
      <span className="hzt__word" aria-hidden>
        {letters.map((ch, i) => (
          <span key={i} className={`hzt__ch${ch === " " ? " is-space" : ""}`} style={{ "--i": i } as React.CSSProperties}>
            {ch === " " ? " " : ch}
          </span>
        ))}
      </span>
      {/* three slices of the same word: they only show while glitching */}
      <span className="hzt__slice hzt__slice--a" aria-hidden>{text}</span>
      <span className="hzt__slice hzt__slice--b" aria-hidden>{text}</span>
      <span className="hzt__slice hzt__slice--c" aria-hidden>{text}</span>
      <span className="hzt__glint" aria-hidden>{text}</span>
      <span className="hzt__flare" aria-hidden />
    </h1>
  );
}
