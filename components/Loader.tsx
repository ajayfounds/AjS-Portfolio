"use client";

/**
 * Entry loader. Shown on every full page load (not on in-app navigation).
 * While the counter climbs, it loads everything the landing page shows:
 * every <img> (lazy ones are switched to eager), inline background images,
 * video first frames, the About page's carousel covers, and the web fonts.
 * The number always moves (real progress or an easing time curve, whichever is further),
 * holds under 100 until everything is in, never sits under ~1.1s (so it reads as a
 * moment, not a flash) and never waits past 6s, so a slow file can't trap a visitor.
 * On a phone it only waits for the first two screens of the page, and 3.5s at most.
 * Then the sheet slides up and the page rises in underneath.
 *
 * Look taken from the reference recording: big serif digits that tick up, an
 * accent "%" set high, the drawn face to the left with a thought cloud, a caption and a hairline bar.
 */

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { favorites } from "@/lib/data";
import { onPhone } from "@/lib/device";
import { rcFontVars } from "@/lib/rcFonts";

const MIN_MS = 1100;
const MAX_MS = 6000;
const MAX_MS_PHONE = 3500;

function collect(pathname: string) {
  const urls = new Set<string>();
  const reach = onPhone() ? window.innerHeight * 2 : Infinity;
  const near = (el: Element) => reach === Infinity || el.getBoundingClientRect().top < reach;
  const imgs = Array.from(document.images).filter(near);
  imgs.forEach((img) => { if (img.loading === "lazy") img.loading = "eager"; });
  document.querySelectorAll<HTMLElement>("[style*='background-image']").forEach((el) => {
    if (!near(el)) return;
    const m = /url\(["']?([^"')]+)["']?\)/.exec(el.style.backgroundImage);
    if (m) urls.add(m[1]);
  });
  // the About carousel shows one shelf at a time; load every cover now
  if (reach === Infinity && pathname.startsWith("/about")) favorites.forEach((c) => c.items.forEach((f) => urls.add(f.img)));
  const videos = Array.from(document.querySelectorAll<HTMLVideoElement>("video:not([data-late])")).filter(near);
  videos.forEach((v) => { if (v.preload !== "auto") { v.preload = "auto"; if (v.readyState === 0) v.load(); } });
  return { imgs, urls: Array.from(urls), videos };
}

function track(pathname: string, onProgress: (done: number, total: number) => void) {
  const { imgs, urls, videos } = collect(pathname);
  const jobs: Promise<void>[] = [];
  const settle = (p: Promise<unknown>) => jobs.push(p.then(() => undefined, () => undefined));

  imgs.forEach((img) => settle(img.complete ? Promise.resolve() : new Promise((r) => { img.addEventListener("load", r, { once: true }); img.addEventListener("error", r, { once: true }); })));
  urls.forEach((u) => settle(new Promise((r) => { const im = new window.Image(); im.onload = im.onerror = r; im.src = u; })));
  // a first frame is enough: the clip plays on from what's buffered
  videos.forEach((v) => settle(v.readyState >= 2 ? Promise.resolve() : new Promise((r) => { v.addEventListener("loadeddata", r, { once: true }); v.addEventListener("error", r, { once: true }); })));
  if (document.fonts?.ready) settle(document.fonts.ready);

  let done = 0;
  const total = jobs.length || 1;
  onProgress(0, total);
  jobs.forEach((j) => j.then(() => onProgress(++done, total)));
  return Promise.all(jobs);
}

/* one digit place: when its value changes, the new digit slides up in and the old one slides out,
   always a single step (no long backwards rolls), finished before the next tick */
function Digit({ d }: { d: number }) {
  return (
    <span className="ld-col" aria-hidden="true">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={d} className="ld-dig"
          initial={{ y: "38%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} exit={{ y: "-38%", opacity: 0 }}
          transition={{ duration: 0.12, ease: [0.23, 1, 0.32, 1] }}
        >{d}</motion.span>
      </AnimatePresence>
    </span>
  );
}

/* little thoughts that float out of the head while it works; a tick once it's done */
const THOUGHTS = [
  <path key="bulb" d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.5.4.8.9.8 1.5V16h5.4v-.6c0-.6.3-1.1.8-1.5A6 6 0 0 0 12 3z" />,
  <path key="pen" d="M4 20l4-1 10.5-10.5a2.1 2.1 0 0 0-3-3L5 16l-1 4zM14 7l3 3" />,
  <g key="grid"><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></g>,
  <path key="frame" d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" />
];
const TICK = <path key="tick" d="M5 12.5l4.5 4.5L19 7.5" />;

function Thought({ done }: { done: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (done) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % THOUGHTS.length), 900);
    return () => window.clearInterval(t);
  }, [done]);
  return (
    <span className="ld-think" aria-hidden="true">
      <i className="ld-think__dot ld-think__dot--1" />
      <i className="ld-think__dot ld-think__dot--2" />
      <span className="ld-think__cloud">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <AnimatePresence mode="wait" initial={false}>
            <motion.g key={done ? "tick" : i} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.18 }} style={{ transformOrigin: "12px 12px" }}>
              {done ? TICK : THOUGHTS[i]}
            </motion.g>
          </AnimatePresence>
        </svg>
      </span>
    </span>
  );
}

export default function Loader() {
  const pathname = usePathname() ?? "/";
  const lenis = useLenis();
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<"load" | "lift" | "gone">("load");
  const target = useRef(0);
  const finished = useRef(false);

  // hold the page still while loading
  useEffect(() => {
    if (phase === "gone") { lenis?.start(); return; }
    lenis?.stop();
  }, [lenis, phase]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("ld-on");
    // counted from when the page began to open: the sheet is up from the first paint, so on a
    // slow phone, where the files are in before this runs, the wait isn't served twice
    const t0 = 0;
    const phone = onPhone();
    let shown = 0, timer = 0;

    track(pathname, (done, total) => { target.current = (done / total) * 100; }).then(() => { finished.current = true; });
    const cap = window.setTimeout(() => { finished.current = true; }, phone ? MAX_MS_PHONE : MAX_MS);

    // the count always moves: it follows the real downloads or an easing time curve,
    // whichever is further, holds just under 100 until everything is in, then runs home
    const step = () => {
      const elapsed = performance.now() - t0;
      const curve = 94 * (1 - Math.exp(-elapsed / 1500));
      const done = finished.current && elapsed >= MIN_MS;
      const goal = done ? 100 : Math.min(97, Math.max(target.current, curve));
      if (shown < goal) shown = Math.min(goal, shown + Math.max(done ? (phone ? 10 : 4) : 1, Math.round((goal - shown) * (done ? (phone ? 0.6 : 0.45) : 0.3))));
      setN(shown);
      if (shown >= 100) {
        timer = window.setTimeout(() => {
          setPhase("lift");
          root.classList.add("ld-reveal");
          // pages can start their entrance as the sheet lifts
          (window as Window & { __ldLift?: boolean }).__ldLift = true;
          window.dispatchEvent(new Event("ld:lift"));
          timer = window.setTimeout(() => {
            setPhase("gone"); root.classList.remove("ld-on", "ld-reveal");
            // tell the background loader it can start on the other pages
            (window as Window & { __ldDone?: boolean }).__ldDone = true;
            window.dispatchEvent(new Event("ld:done"));
          }, 1000);
        }, phone ? 220 : 420);
        return;
      }
      timer = window.setTimeout(step, 150);
    };
    timer = window.setTimeout(step, 150);
    return () => { window.clearTimeout(timer); window.clearTimeout(cap); root.classList.remove("ld-on", "ld-reveal"); };
    // runs once per full page load; in-app navigation keeps the shell mounted
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "gone") return null;
  const digits = String(n).split("").map(Number);

  return (
    <div className={`ld ${rcFontVars}${phase === "lift" ? " is-lifting" : ""}`} role="status" aria-live="polite" aria-label={`Loading, ${n} percent`}>
      <div className="ld__inner">
        <div className="ld__row">
          <span className="ld__face">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ld__mark" src="/loader-face.webp" alt="" width={200} height={200} fetchPriority="high" />
            <Thought done={n >= 100} />
          </span>
          <p className="ld__num">
            {digits.map((d, i) => <Digit key={digits.length - i} d={d} />)}
            <span className="ld__pct" aria-hidden="true">%</span>
          </p>
        </div>
        <p className="ld__cap">Getting the work ready</p>
        <span className="ld__bar" aria-hidden="true"><i style={{ transform: `scaleX(${n / 100})` }} /></span>
      </div>
    </div>
  );
}
