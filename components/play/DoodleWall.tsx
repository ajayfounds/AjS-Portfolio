"use client";

/**
 * A chalkboard corner: visitors draw with the playground's pens and every
 * stroke fades away after a few seconds, like breath on glass. Nothing is
 * saved or sent anywhere.
 */

import { useEffect, useRef, useState } from "react";

const PENS = [
  { name: "Ink", c: "#1f2329" },
  { name: "Zap blue", c: "#0a5cff" },
  { name: "Sun", c: "#f2b400" },
  { name: "Clay", c: "#b9472f" },
  { name: "Moss", c: "#2f6b45" },
  { name: "Night", c: "#2b2577" }
];
const LIFE = 6000; // ms a stroke stays before it has faded out

type Pt = { x: number; y: number };
type Stroke = { c: string; w: number; pts: Pt[]; born: number };

export default function DoodleWall() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [pen, setPen] = useState(1);
  const [drawn, setDrawn] = useState(false);
  const strokes = useRef<Stroke[]>([]);
  const live = useRef<Stroke | null>(null);
  const penRef = useRef(pen);
  penRef.current = pen;

  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    let raf = 0, w = 0, h = 0;
    const fit = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(cv);

    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, w, h);
      strokes.current = strokes.current.filter((s) => s === live.current || now - s.born < LIFE);
      for (const s of strokes.current) {
        const age = s === live.current ? 0 : (now - s.born) / LIFE;
        ctx.globalAlpha = Math.max(0, 1 - age * age);
        ctx.strokeStyle = s.c; ctx.lineWidth = s.w; ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.beginPath();
        s.pts.forEach((p, i) => {
          if (i === 0) { ctx.moveTo(p.x, p.y); return; }
          const q = s.pts[i - 1];
          ctx.quadraticCurveTo(q.x, q.y, (q.x + p.x) / 2, (q.y + p.y) / 2);
        });
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      raf = strokes.current.length ? requestAnimationFrame(draw) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };

    const at = (e: PointerEvent): Pt => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const down = (e: PointerEvent) => {
      try { cv.setPointerCapture(e.pointerId); } catch { /* not a live pointer: draw anyway */ }
      live.current = { c: PENS[penRef.current].c, w: e.pointerType === "touch" ? 5 : 4, pts: [at(e)], born: performance.now() };
      strokes.current.push(live.current);
      setDrawn(true); kick();
    };
    const move = (e: PointerEvent) => { if (live.current) { live.current.pts.push(at(e)); kick(); } };
    const up = () => { if (live.current) { live.current.born = performance.now(); live.current = null; kick(); } };
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); cv.removeEventListener("pointerdown", down); cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerup", up); cv.removeEventListener("pointercancel", up); };
  }, []);

  return (
    <div className="pg-doodle">
      <canvas ref={canvas} className="pg-doodle__board" aria-label="Drawing board. Strokes fade after a few seconds." role="img" />
      {!drawn && <p className="pg-doodle__hint" aria-hidden="true">Draw something. It fades in a few seconds.</p>}
      <div className="pg-doodle__pens" role="radiogroup" aria-label="Pen colour">
        {PENS.map((p, i) => (
          <button
            key={p.c} type="button" role="radio" aria-checked={pen === i} aria-label={p.name}
            className={`pg-pen${pen === i ? " is-on" : ""}`} style={{ "--pen": p.c } as React.CSSProperties}
            onClick={() => setPen(i)}
          />
        ))}
      </div>
    </div>
  );
}
