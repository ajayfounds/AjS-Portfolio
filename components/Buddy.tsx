"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type HatKey = "party" | "cap" | "bucket" | "tophat" | "sprout" | "none";

// mirrors the reference "favorite hats" set: sprout, party, cap, bucket, top hat
const HATS: { key: HatKey; label: string }[] = [
  { key: "none", label: "no hat" },
  { key: "sprout", label: "sprout" },
  { key: "party", label: "party hat" },
  { key: "cap", label: "cap" },
  { key: "bucket", label: "bucket hat" },
  { key: "tophat", label: "top hat" }
];

const IDLE_PHRASES = [
  "sup?", "hello :)", "just vibing", "sniff sniff", "◡̈", "boop", "wander time",
  "ooh shiny", "you still here?", "design is hard", "need coffee", "pixel hunting",
  "hmm…", "what's that?", "weee", "kerning…", "snack?", "is it 8px or 12?"
];
const CLINGY = ["wait for me!", "where you going?", "coming!", "don't leave :(", "follow you!", "hi hi hi", "psst, hey"];
const CLUMSY = ["whoa!", "oof", "oops", "tripped!", "i meant to do that", "ow", "wobble"];
const HAPPY = ["hehe", "boop! :)", "pet me more", "yay!", "<3", "you found me!"];
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const pick = (a: string[]) => a[Math.floor(Math.random() * a.length)];

function Hat({ type }: { type: HatKey }) {
  switch (type) {
    case "party":
      return (
        <svg className="buddy__hat" width="26" height="22" viewBox="0 0 26 22" aria-hidden>
          <polygon points="13,1 23,19 3,19" fill="#bf5a7a" />
          <circle cx="13" cy="2.5" r="2.6" fill="#e8c84a" />
          <circle cx="9" cy="13" r="1.3" fill="#f3f1eb" />
          <circle cx="16" cy="10" r="1.3" fill="#f3f1eb" />
        </svg>
      );
    case "cap":
      return (
        <svg className="buddy__hat" width="30" height="18" viewBox="0 0 30 18" aria-hidden>
          <path d="M5 13a9.5 9.5 0 0 1 19 0z" fill="#168b9d" />
          <path d="M22 13c4.6 0 7 1.6 7 2.6 0 .5-.6.9-1.5.9H22z" fill="#12707f" />
          <circle cx="14.5" cy="4" r="1.5" fill="#0e535e" />
        </svg>
      );
    case "bucket":
      return (
        <svg className="buddy__hat" width="30" height="20" viewBox="0 0 30 20" aria-hidden>
          <path d="M9 5h12l1.6 9H7.4z" fill="#e8c84a" />
          <path d="M4 13h22l-1.6 4.4H5.6z" fill="#d4b23e" />
        </svg>
      );
    case "tophat":
      return (
        <svg className="buddy__hat" width="28" height="24" viewBox="0 0 28 24" aria-hidden>
          <ellipse cx="14" cy="18.5" rx="13" ry="3" fill="#242424" />
          <rect x="8" y="2" width="12" height="15" rx="1.4" fill="#242424" />
          <rect x="7.6" y="12" width="12.8" height="3.2" fill="#cb7836" />
        </svg>
      );
    case "sprout":
      return (
        <svg className="buddy__hat" width="26" height="22" viewBox="0 0 26 24" aria-hidden>
          <path d="M13 24V9" stroke="#2a8f50" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M13 13C6 13 5 5 5 5c7 0 8 8 8 8z" fill="#2a8f50" />
          <path d="M13 11c7 0 8-8 8-8-7 0-8 8-8 8z" fill="#39a862" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Buddy() {
  const [hat, setHat] = useState<HatKey>("cap");
  const [menuOpen, setMenuOpen] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);

  const menuOpenRef = useRef(false);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout>>();
  const squashTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  const say = (t: string, ms = 2200) => {
    clearTimeout(bubbleTimer.current);
    setBubble(t);
    bubbleTimer.current = setTimeout(() => setBubble(null), ms);
  };

  // all mutable physics state lives here (no React re-renders per frame)
  const s = useRef({
    x: 40, y: 200, vx: 0, vy: 0, facing: 1, lastFacing: 1,
    held: false, grounded: false, dragging: false,
    supportEl: null as Element | null, // the card/box it's currently standing on (null = ground)
    mode: "idle", modeUntil: 0, targetX: 40,
    px: 0, py: 0, plx: 0, ply: 0, pt: 0, pvx: 0, pvy: 0,
    grabX: 0, grabY: 0, downCX: 0, downCY: 0,
    cursorX: 0, cursorY: 0, lastMove: -9999, rot: 0, spin: 0
  }).current;

  useEffect(() => {
    const PET_W = 44, PET_H = 52, M = 8;
    const G = 2400, REST = 0.5, FR = 0.86, AIR = 0.99, WALK = 85, RUN = 230;
    let plats: { l: number; r: number; top: number; el: Element }[] = [];

    // what is Buddy standing on or next to? answers with a line about it
    const CARD_LINES: Record<string, string[]> = {
      "Wanderly": ["wanna plan a trip?", "day-by-day plans!", "pack your bags"],
      "CredCare": ["no red banners here", "trust meter going up", "your score is safe"],
      "Payment Limbo": ["did my payment go through?", "pending… pending…", "don't pay twice!"],
      "MONALISA": ["ooh, fashion", "add to cart?", "15 screens, wow"],
      "Real Estate Dashboard": ["who's waiting?", "signed contract!", "what's next, agent?"]
    };
    const PAGE_LINES: [string, string[]][] = [
      ["/work/", ["reading the case study?", "the good part is coming", "take notes"]],
      ["/about", ["meet Ajay", "quack?", "try on a hat"]],
      ["/experience", ["real teams, real work", "scroll for more"]],
      ["/skills", ["figma, figma, figma", "so many tools"]],
      ["/playground", ["ooh, side projects", "click one!"]],
      ["/visitor-gallery", ["sign the guestbook!", "find your card"]]
    ];
    const contextLine = (): string | null => {
      const cxp = s.x + PET_W / 2;
      const probes: [number, number][] = [[cxp, s.y + PET_H + 6], [cxp - 46, s.y + PET_H / 2], [cxp + 46, s.y + PET_H / 2]];
      let el = s.supportEl as Element | null;
      for (const [px, py] of probes) {
        if (el) break;
        const hit = document.elementFromPoint(px, py);
        if (hit && !hit.closest(".buddy-stage")) el = hit;
      }
      if (el) {
        const card = el.closest(".card");
        if (card) {
          const n = card.querySelector(".card__name")?.textContent?.trim() ?? "";
          return CARD_LINES[n] ? pick(CARD_LINES[n]) : `${n}? nice one`;
        }
        if (el.closest(".work__resume")) return pick(["grab the resume!", "hire him :)"]);
        if (el.closest(".log")) return pick(["read the latest log!", "what's he up to?"]);
        if (el.closest(".footer")) return pick(["pick an envelope!", "say hello :)", "write to him!"]);
        if (el.closest(".sidebar")) return pick(["he's open to work!", "check the resume", "that sun is his logo"]);
        if (el.closest(".journey")) return pick(["look at that journey", "so many hats"]);
      }
      const path = window.location.pathname;
      const page = PAGE_LINES.find(([k]) => path.startsWith(k));
      return page ? pick(page[1]) : null;
    };

    // a ballistic jump that lands on a visible card
    const leap = () => {
      const here = s.supportEl;
      const options = plats.filter((p) => p.el !== here && p.r - p.l > PET_W + 12 && p.top > 60);
      if (!options.length) return false;
      const p = options[Math.floor(Math.random() * options.length)];
      const tx = clamp(rand(p.l + 6, p.r - PET_W - 6), M, maxX());
      const dx = tx - s.x, dy = p.top - PET_H - s.y;
      const T = clamp(Math.hypot(dx, dy) / 900, 0.5, 0.95);
      s.vx = dx / T;
      s.vy = (dy - 0.5 * G * T * T) / T;
      s.grounded = false; s.supportEl = null;
      if (Math.random() < 0.4) s.spin = (360 / T) * Math.sign(dx || 1);
      say(pick(["geronimo!", "wheee", "here i go!", "parkour!"]), 1200);
      return true;
    };

    const floorY = () => window.innerHeight - PET_H - M;
    const maxX = () => window.innerWidth - PET_W - M;

    // init on the floor, bottom-left
    s.x = clamp(40, M, maxX());
    s.y = floorY();
    s.grounded = true;

    const cls = (name: string, on: boolean) => rootRef.current?.classList.toggle(name, on);

    const doSquash = () => {
      cls("is-squash", true);
      clearTimeout(squashTimer.current);
      squashTimer.current = setTimeout(() => cls("is-squash", false), 200);
    };

    const chooseAction = (now: number) => {
      const mx = maxX();
      const cxNow = s.x + PET_W / 2;
      const cursorFresh = now - s.lastMove < 2600 && Math.abs(s.cursorX - cxNow) > 40;
      // walkable range — when standing on a card, mostly stay on it (walk along it),
      // and only sometimes wander off to roam the rest of the page
      let lo = M, hi = mx;
      if (s.supportEl && Math.random() < 0.6) {
        const sr = s.supportEl.getBoundingClientRect();
        lo = clamp(sr.left + 2, M, mx);
        hi = clamp(sr.right - PET_W - 2, M, mx);
        if (hi <= lo) { lo = M; hi = mx; }
      }
      const r = Math.random();
      // clingy: chase the cursor whenever it has moved recently
      if (cursorFresh && r < 0.38) {
        s.mode = "walk";
        s.targetX = clamp(s.cursorX - PET_W / 2, M, mx);
        s.modeUntil = now + 6000;
        if (Math.random() > 0.45) say(pick(CLINGY), 1600);
      } else if (r < 0.56) {
        s.mode = "walk";
        s.targetX = clamp(rand(lo, hi), M, mx);
        s.modeUntil = now + 7000;
      } else if (r < 0.66) {
        s.mode = "run";
        s.targetX = clamp(rand(M, mx), M, mx);
        s.modeUntil = now + 5000;
        if (Math.random() > 0.5) say(pick(["zoom!", "race you", "gotta go fast"]), 1200);
      } else if (r < 0.8 && leap()) {
        s.mode = "idle";
        s.modeUntil = now + 1600;
      } else if (r < 0.92) {
        s.mode = "idle";
        s.modeUntil = now + rand(800, 1800);
        if (Math.random() > 0.25) say(contextLine() ?? pick(IDLE_PHRASES), 2400);
      } else if (r < 0.97) {
        s.mode = "idle";
        s.vy = -760; // hop
        s.grounded = false;
        s.modeUntil = now + 1400;
        if (Math.random() > 0.4) say(pick(["hop!", "boing", "wheee"]), 1100);
      } else {
        s.mode = "sit";
        s.modeUntil = now + rand(2200, 4600);
        say("zzz…", 2400);
      }
    };

    // cards / boxes that act as walkable surfaces
    const SURF_SEL = ".card, .gcard, .log, .community, .sidebar__explore, .vgal__guestbook, .play__card, .wswitch--dock.is-shown";
    // the floating My Work switch: the pet climbs onto it instead of walking through it
    const isDock = (el: Element | null) => !!el && el.classList.contains("wswitch--dock");
    let surfaces: Element[] = [];
    const refreshSurfaces = () => { surfaces = Array.from(document.querySelectorAll(SURF_SEL)); };
    refreshSurfaces();

    let raf = 0;
    let last = performance.now();
    let greeted = false;
    let frame = 0;

    const step = (now: number) => {
      let dt = (now - last) / 1000;
      last = now;
      if (dt > 0.04) dt = 0.04;
      const H = window.innerHeight, W = window.innerWidth;
      const groundFeet = H - M;       // ground rest line (pet feet)
      const mX = W - PET_W - M;

      if (!greeted && now > 700) { greeted = true; say("hi! :)", 2200); }
      if (frame++ % 40 === 0) refreshSurfaces();

      // build current platform rects (viewport coords; refresh each frame so the
      // pet rides cards as the page scrolls)
      plats = [];
      for (const el of surfaces) {
        const r = el.getBoundingClientRect();
        if (r.width > 40 && r.bottom > 0 && r.top < H) plats.push({ l: r.left, r: r.right, top: r.top, el });
      }
      const cx = () => s.x + PET_W / 2;

      if (s.held) {
        s.x += (s.px - s.grabX - s.x) * Math.min(1, dt * 26);
        s.y += (s.py - s.grabY - s.y) * Math.min(1, dt * 26);
        s.grounded = false; s.supportEl = null;
        cls("is-walking", false); cls("is-sitting", false);
      } else {
        // ---- horizontal ----
        s.x += s.vx * dt;
        if (s.x < M) { s.x = M; s.vx = Math.abs(s.vx) * REST; s.facing = 1; }
        if (s.x > mX) { s.x = mX; s.vx = -Math.abs(s.vx) * REST; s.facing = -1; }

        // ---- standing on a surface: stick to it, walk off its edges ----
        if (s.grounded) {
          if (s.supportEl) {
            const r = s.supportEl.getBoundingClientRect();
            const gone = isDock(s.supportEl) && !s.supportEl.classList.contains("is-shown");
            const ok = !gone && r.width > 30 && r.bottom > 0 && r.top < H && cx() > r.left + 2 && cx() < r.right - 2;
            if (ok) { s.y = r.top - PET_H; s.vy = 0; } else { s.grounded = false; s.supportEl = null; }
          } else {
            // walking along the ground into the floating switch: step up onto it
            const dock = plats.find((p) => isDock(p.el) && p.el.classList.contains("is-shown") && cx() > p.l - 4 && cx() < p.r + 4);
            if (dock) { s.y = dock.top - PET_H; s.supportEl = dock.el; }
            else s.y = groundFeet - PET_H; // ground
            s.vy = 0;
          }
        }

        // ---- airborne: gravity + land on the highest surface crossed ----
        if (!s.grounded) {
          const prevFeet = s.y + PET_H;
          s.vy += G * dt;
          s.y += s.vy * dt;
          s.vx *= AIR;
          const newFeet = s.y + PET_H;
          if (s.vy >= 0) {
            let best = Infinity, bestEl: Element | null = null;
            for (const p of plats) {
              if (cx() < p.l + 4 || cx() > p.r - 4) continue;
              if (prevFeet <= p.top + 8 && newFeet >= p.top && p.top < best) { best = p.top; bestEl = p.el; }
            }
            if (newFeet >= groundFeet && groundFeet < best) { best = groundFeet; bestEl = null; }
            if (best !== Infinity) {
              s.y = best - PET_H;
              if (s.vy > 340) { s.vy = -s.vy * REST; doSquash(); }
              else {
                s.vy = 0;
                if (!s.grounded) {
                  doSquash();
                  if (bestEl) { s.mode = "idle"; s.modeUntil = now + rand(1400, 2600); s.supportEl = bestEl; say(contextLine() ?? "comfy!", 1800); } // landed on a card: talk about it
                }
                s.grounded = true; s.supportEl = bestEl;
              }
              s.vx *= FR;
            }
          }
        }

        // ---- behaviour FSM (only while grounded) ----
        if (s.grounded && !menuOpenRef.current) {
          if (now > s.modeUntil) chooseAction(now);
          if (s.mode === "walk" || s.mode === "run") {
            const d = s.targetX - s.x;
            const speed = s.mode === "run" ? RUN : WALK;
            if (Math.abs(d) < 3) {
              s.vx = 0; s.mode = "idle"; s.modeUntil = now + rand(900, 2200);
              cls("is-walking", false);
            } else if (Math.random() < 0.006) {
              // clumsy stumble mid-walk
              doSquash(); s.vx = -Math.sign(d) * 90; s.facing = d > 0 ? 1 : -1;
              s.mode = "idle"; s.modeUntil = now + rand(500, 1000);
              cls("is-walking", false); say(pick(CLUMSY), 1200);
            } else {
              s.facing = d > 0 ? 1 : -1;
              s.vx = Math.sign(d) * speed;
              cls("is-walking", true); cls("is-sitting", false);
            }
          } else if (s.mode === "sit") {
            s.vx *= 0.6; cls("is-walking", false); cls("is-sitting", true);
          } else {
            // idle: turn to look at the cursor (clingy attention)
            if (now - s.lastMove < 2600) s.facing = s.cursorX > cx() ? 1 : -1;
            s.vx *= 0.6; cls("is-walking", false); cls("is-sitting", false);
          }
        } else {
          cls("is-walking", false);
          if (menuOpenRef.current) s.vx *= 0.6;
        }
      }

      // spin while flying, then settle upright on landing
      if (!s.grounded && !s.held) s.rot += s.spin * dt;
      else { s.spin = 0; s.rot = ((s.rot % 360) + 540) % 360 - 180; s.rot *= 0.8; if (Math.abs(s.rot) < 0.5) s.rot = 0; }

      const root = rootRef.current, flip = flipRef.current;
      if (root) root.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.rot}deg)`;
      if (flip && s.facing !== s.lastFacing) {
        flip.style.transform = `scaleX(${s.facing})`;
        s.lastFacing = s.facing;
      }

      raf = requestAnimationFrame(step);
    };

    // track the pointer so the pet can be clingy and chase / look at it
    const onPointer = (e: PointerEvent) => {
      s.cursorX = e.clientX; s.cursorY = e.clientY; s.lastMove = performance.now();
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      clearTimeout(bubbleTimer.current);
      clearTimeout(squashTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onDown = (e: React.PointerEvent) => {
    rootRef.current?.setPointerCapture(e.pointerId);
    s.held = true;
    s.dragging = false;
    s.grabX = e.clientX - s.x;
    s.grabY = e.clientY - s.y;
    s.px = e.clientX; s.py = e.clientY;
    s.plx = e.clientX; s.ply = e.clientY; s.pt = performance.now();
    s.downCX = e.clientX; s.downCY = e.clientY;
    rootRef.current?.classList.add("is-held");
  };

  const onMove = (e: React.PointerEvent) => {
    if (!s.held) return;
    const now = performance.now();
    const dt = Math.max(0.001, (now - s.pt) / 1000);
    s.pvx = (e.clientX - s.plx) / dt;
    s.pvy = (e.clientY - s.ply) / dt;
    s.plx = e.clientX; s.ply = e.clientY; s.pt = now;
    s.px = e.clientX; s.py = e.clientY;
    if (!s.dragging && Math.hypot(e.clientX - s.downCX, e.clientY - s.downCY) > 5) {
      s.dragging = true;
      if (menuOpenRef.current) setMenuOpen(false);
      say(Math.random() > 0.5 ? "put me down!" : "wheee!", 4000);
    }
  };

  const onUp = (e: React.PointerEvent) => {
    if (!s.held) return;
    s.held = false;
    rootRef.current?.classList.remove("is-held");
    rootRef.current?.releasePointerCapture?.(e.pointerId);
    if (s.dragging) {
      s.vx = clamp(s.pvx, -1500, 1500);
      s.vy = clamp(s.pvy, -1700, 1700);
      // thrown hard: tumble through the air
      const speed = Math.hypot(s.vx, s.vy);
      s.spin = speed > 650 ? clamp(s.vx * 0.9, -900, 900) || 540 : 0;
      if (speed > 650) say(pick(["aaaah!", "weee!", "i can fly!"]), 1400);
      s.mode = "idle";
      s.modeUntil = performance.now() + 700;
    } else {
      setMenuOpen((v) => !v);
      if (Math.random() > 0.4) say(pick(HAPPY), 1400);
    }
    s.dragging = false;
  };

  return (
    <div className="buddy-stage" aria-hidden>
      <div className="buddy" ref={rootRef} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}>
        <AnimatePresence>
          {bubble && (
            <motion.div
              className="buddy__bubble"
              initial={{ opacity: 0, y: 6, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.7 }}
              transition={{ type: "spring", stiffness: 500, damping: 26 }}
            >
              {bubble}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="buddy__menu"
              initial={{ opacity: 0, y: 8, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 460, damping: 26 }}
              onPointerDown={(e) => e.stopPropagation()}
            >
              {HATS.map((h) => (
                <button
                  key={h.key}
                  className={`buddy__hat-btn${hat === h.key ? " is-active" : ""}`}
                  aria-label={h.label}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    setHat(h.key);
                    setMenuOpen(false);
                    say("ooh, nice!", 1500);
                  }}
                >
                  {h.key === "none" ? <span className="buddy__none">∅</span> : <Hat type={h.key} />}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="buddy__flip" ref={flipRef}>
          <div className="buddy__char">
            <span className="buddy__hat-slot">
              <Hat type={hat} />
            </span>
            <div className="buddy__body">
              <div className="buddy__eyes">
                <i />
                <i />
              </div>
            </div>
            <div className="buddy__legs">
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
