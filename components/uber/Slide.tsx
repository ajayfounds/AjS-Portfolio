"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { UberSlide } from "./slides";

// Browsers without CSS unit division (tan(atan2())) get the scale from JS instead.
function useFallbackScale(frame: React.RefObject<HTMLDivElement>) {
  useEffect(() => {
    const el = frame.current;
    if (!el || window.CSS?.supports?.("transform", "scale(tan(atan2(1px, 2px)))")) return;
    const ro = new ResizeObserver(() => el.style.setProperty("--ub-s", String(el.clientWidth / 1920)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [frame]);
}

// One 1920 x 1080 board from the artifact, drawn as it is and scaled to fit.
function Board({ html }: { html: string }) {
  const frame = useRef<HTMLDivElement>(null);
  useFallbackScale(frame);
  return (
    <div className="ub-slide__frame" ref={frame}>
      <div className="ub-slide__in" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

function Viewer({ slide, onClose }: { slide: UberSlide; onClose: () => void }) {
  const [big, setBig] = useState(false);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  return createPortal(
    <div className="ub-view" role="dialog" aria-modal="true" aria-label={slide.title} onClick={onClose}>
      <div className="ub-view__bar" onClick={(e) => e.stopPropagation()}>
        <p className="ub-view__t">{slide.title}</p>
        <button type="button" className="ub-view__btn" onClick={() => setBig((b) => !b)} aria-pressed={big}>
          {big ? "Fit to screen" : "Zoom in"}
        </button>
        <button type="button" className="ub-view__btn" ref={close} onClick={onClose}>Close</button>
      </div>
      <div className={big ? "ub-view__stage is-big" : "ub-view__stage"} data-lenis-prevent onClick={(e) => e.stopPropagation()}>
        <div className="ub-view__slide"><Board html={slide.html} /></div>
      </div>
    </div>,
    document.body
  );
}

export default function Slide({ slide }: { slide: UberSlide }) {
  const [open, setOpen] = useState(false);
  return (
    <figure className="ub-slide">
      <div
        className="ub-slide__hit"
        onClick={(e) => { if (!(e.target as HTMLElement).closest("a")) setOpen(true); }}
      >
        <Board html={slide.html} />
      </div>
      <button type="button" className="ub-slide__open" onClick={() => setOpen(true)}>
        <svg viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 7V2h5M11 2h5v5M16 11v5h-5M7 16H2v-5" /></svg>
        <span>Open full size</span>
      </button>
      {open && <Viewer slide={slide} onClose={() => setOpen(false)} />}
    </figure>
  );
}
