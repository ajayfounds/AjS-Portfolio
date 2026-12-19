"use client";

/**
 * AjayLLM's thinking state: a dotted sphere drawn on canvas.
 * The orb is lifted from the 21st.dev "ai-thinking-orb-and-input" component
 * (its dot sphere, light programs, colour sweep and vortex collapse), scaled
 * down for the side panel and recoloured: ink dots that sweep to the page
 * accent when the answer is ready. The pill/card choreography is not used.
 *
 * active=true  → dots assemble top-down, spin, and light up in turn
 * active=false → dots sweep to the accent, then swirl inward and vanish
 */

import { useEffect, useRef } from "react";

const TAU = Math.PI * 2;
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeIO = (t: number) => { t = clamp01(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// fewer rings than the original: the panel orb is about 56px, not 132px
const RINGS = 12;
const DOTS = (() => {
  const rand = mulberry32(7);
  const out: { x: number; y: number; z: number; u: number; s: number }[] = [];
  for (let k = 0; k < RINGS; k++) {
    const y = 1 - ((k + 0.5) / RINGS) * 2;
    const r = Math.sqrt(1 - y * y);
    const m = Math.max(4, Math.round(22 * r));
    for (let j = 0; j < m; j++) {
      const a = (j / m) * TAU + k * 0.35;
      out.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r, u: (1 - y) / 2, s: rand() * TAU });
    }
  }
  return out;
})();
const N = DOTS.length;

function toRgb(ctx: CanvasRenderingContext2D, css: string, fallback: [number, number, number]): [number, number, number] {
  ctx.fillStyle = "#000"; ctx.fillStyle = css.trim() || "#000";
  const v = ctx.fillStyle as string;
  const m = /^#([0-9a-f]{6})$/i.exec(v);
  if (m) { const n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  const r = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(v);
  return r ? [+r[1], +r[2], +r[3]] : fallback;
}

export default function ThinkingOrb({ active, size = 56 }: { active: boolean; size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(size * dpr); canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const css = getComputedStyle(canvas);
    const ink = toRgb(ctx, css.getPropertyValue("--askllm-ink") || "#32404f", [50, 64, 79]);
    const accent = toRgb(ctx, css.getPropertyValue("--cs-accent") || "#c2410c", [194, 65, 12]);

    const R = size * 0.36, C = size / 2, CP = Math.cos(0.35), SP = Math.sin(0.35), STAG = 0.6;
    const lit = new Float32Array(N);
    const pw = [1, 0, 0, 0];
    let time = reduce ? 1.2 : 0, rot = 0, raf = 0, last = performance.now(), born = last, endAt = 0, prog = 0, progAt = last;

    const frame = (now: number) => {
      const dt = reduce ? 0 : Math.min(0.05, (now - last) / 1000);
      last = now; time += dt;

      // the timeline: assemble on mount, think while active, resolve then condense when done
      const tIn = (now - born) / 800;
      if (!activeRef.current && !endAt) endAt = now;
      const tRes = endAt ? (now - endAt) / 600 : 0;
      const tCon = endAt ? (now - endAt - 500) / 520 : 0;
      const k = reduce ? (endAt ? 1 - clamp01(tCon) : 1) : clamp01(easeOut(tIn)) * (endAt ? 1 - easeIO(tCon) : 1);
      const alpha = reduce ? 1 - clamp01(tCon) : easeOut(tIn) * (endAt ? 1 - clamp01((now - endAt - 700) / 320) : 1);
      const spin = endAt ? lerp(0.9, 0.3, easeOut(tRes)) : 0.9 * easeOut(tIn);
      const pop = tIn < 0.52 ? lerp(1, 1.05, easeOut(tIn / 0.52)) : tIn < 1 ? lerp(1.05, 1, easeIO((tIn - 0.52) / 0.48)) : 1;
      const sweep = endAt ? easeIO(tRes) : 0;
      const gain = endAt ? 1 - easeOut(tRes) : 1;
      const floor = endAt ? 0.95 * easeOut((now - endAt - 300) / 500) : 0;
      const vortex = endAt ? 1.6 * easeIO(tCon) : 0;

      // the light program changes every 1.15s while thinking
      if (!endAt && now - progAt > 1150) { prog = (prog + 1) % 4; progAt = now; }
      const stepW = dt / 0.35;
      for (let q = 0; q < 4; q++) { const d = (q === prog ? 1 : 0) - pw[q]; pw[q] += Math.abs(d) <= stepW ? d : d > 0 ? stepW : -stepW; }

      rot += spin * dt;
      const yaw = rot + vortex, cy = Math.cos(yaw), sy = Math.sin(yaw);
      const decay = Math.exp(-dt / 0.5);
      const h0 = (time * 300) % N, h3 = (time * 480) % N;
      const a1 = time * 0.8, b1 = Math.sin(time * 0.5) * 0.9;
      const f1 = [Math.cos(b1) * Math.cos(a1), Math.sin(b1), Math.cos(b1) * Math.sin(a1)];
      const a2 = time * 0.55 + 2.1, b2 = Math.cos(time * 0.42) * 0.9;
      const f2 = [Math.cos(b2) * Math.cos(a2), Math.sin(b2), Math.cos(b2) * Math.sin(a2)];
      const lat = Math.sin(time * 2.2);

      ctx.clearRect(0, 0, size, size);
      const pts: { x: number; y: number; r: number; d: number; c: string }[] = [];
      for (let n = 0; n < N; n++) {
        const { x: dx, y: dy, z: dz, u, s } = DOTS[n];
        let pulse = 0;
        if (pw[0] > 0.001) { let dd = Math.abs(n - h0); if (dd > N - dd) dd = N - dd; const v = Math.max(0, 1 - dd / 12); pulse = Math.max(pulse, v * v * pw[0]); }
        if (pw[1] > 0.001) {
          const v = Math.max(Math.max(0, (dx * f1[0] + dy * f1[1] + dz * f1[2] - 0.72) / 0.28), Math.max(0, (dx * f2[0] + dy * f2[1] + dz * f2[2] - 0.72) / 0.28));
          pulse = Math.max(pulse, v * v * pw[1]);
        }
        if (pw[2] > 0.001) { const e = dy - lat; const v = Math.max(0, 1 - (e * e) / 0.02); pulse = Math.max(pulse, v * v * pw[2]); }
        if (pw[3] > 0.001) { let dd = Math.abs(n - h3); if (dd > N - dd) dd = N - dd; const v = Math.max(0, 1 - dd / 16); pulse = Math.max(pulse, v * v * pw[3]); }
        const l = Math.max(lit[n] * decay, pulse * gain);
        lit[n] = l;

        // top dots arrive first; the bottom collapses first
        const ki = clamp01(k * (1 + STAG) - STAG * u);
        if (ki <= 0.001) continue;
        const eo = easeOut(ki), kk = eo * pop;
        const x1 = dx * cy + dz * sy, z1 = -dx * sy + dz * cy;
        const y2 = dy * CP - z1 * SP, z2 = dy * SP + z1 * CP;
        const f = 2.8 / (2.8 - z2), depth = (z2 + 1) / 2;
        let ox = x1 * R * kk * f, oy = -y2 * R * kk * f;
        if (vortex > 0.001) {
          const sw = (1 - ki) * vortex * 1.5, c = Math.cos(sw), si = Math.sin(sw);
          const tx = ox * c - oy * si; oy = ox * si + oy * c; ox = tx;
        }
        const g = clamp01((sweep * 1.4 - u) / 0.4);
        let a = 0.12 + 0.035 * Math.sin(s + time * 1.6) * (1 - g) + 0.3 * depth * depth + 0.7 * l * (1 - g) + g * (0.55 + 0.4 * depth) + 2 * g * (1 - g);
        a = Math.min(1, Math.max(a, floor * (0.7 + 0.3 * depth))) * eo * alpha;
        if (a <= 0.01) continue;
        // ink while thinking; lit dots and the resolve sweep take the page accent
        const toAccent = Math.max(g, l * 0.85);
        const r = Math.round(lerp(ink[0], accent[0], toAccent)), gg = Math.round(lerp(ink[1], accent[1], toAccent)), b = Math.round(lerp(ink[2], accent[2], toAccent));
        pts.push({
          x: C + ox, y: C + oy, d: depth,
          r: ((0.5 + 0.6 * depth) * f * (size / 64) + 0.55 * l + g * 0.15) * (0.4 + 0.6 * eo),
          c: `rgba(${r},${gg},${b},${a.toFixed(3)})`
        });
      }
      // back half first, then the front half
      for (let pass = 0; pass < 2; pass++) {
        for (const p of pts) {
          if ((p.d >= 0.5) !== (pass === 1)) continue;
          ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill();
        }
      }
      if (endAt && now - endAt > 1100) return; // fully collapsed
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [size]);

  return <canvas ref={ref} className="ar-orb" style={{ width: size, height: size }} aria-hidden="true" />;
}
