"use client";

/**
 * Playground: my creative room.
 *
 * 1. Hero: the title lands letter by letter from all over the room (GSAP SplitText),
 *    stickers drop onto the floor and can be thrown around, and a 3D toy box
 *    (three.js) floats beside it.
 * 2. The desk: every side build is a card scattered on a cutting mat. Cards can be
 *    picked up and thrown (Draggable + Inertia), tilt toward the pointer, and the
 *    liquid-glass switch tidies them into a grid and back (Flip). Each card is a real
 *    link: a click without a drag opens the project.
 * 3. Two crossing tape strips of what the room is made of.
 * 4. The toy shelf: four Hairline figures that answer the pointer.
 * 5. A doodle wall whose ink fades.
 *
 * Touch screens and reduced motion get the calm version: a tidy grid, no throwing,
 * no scatter, still toys.
 */

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";
import { Physics2DPlugin } from "gsap/Physics2DPlugin";
import { Keyboard, Turntable, Vault, Laptop } from "@lucasmarkes/hairline/react";
import { playground } from "@/lib/data";
import DoodleWall from "./DoodleWall";

gsap.registerPlugin(useGSAP, Draggable, InertiaPlugin, Flip, SplitText, Physics2DPlugin);

const Toys3D = dynamic(() => import("./Toys3D"), { ssr: false, loading: () => <div className="pg-toys" aria-hidden="true" /> });

type LoaderFlags = Window & { __ldLift?: boolean; __ldDone?: boolean };

// where each card lies on the mat when the desk is messy (fixed, so server and client agree)
const SCATTER = [
  { x: 2, y: 5, r: -6 }, { x: 35, y: 1, r: 4 }, { x: 68, y: 7, r: -3 },
  { x: 6, y: 52, r: 5 }, { x: 38, y: 49, r: -4 }, { x: 69, y: 55, r: 7 }
];
const STICKERS = [
  { t: "open late", c: "#ffd21e", ink: "#1f2329", r: -8 },
  { t: "messy on purpose", c: "#0a5cff", ink: "#fff", r: 5 },
  { t: "built with Claude", c: "#f2b6c6", ink: "#3b1d27", r: -3 },
  { t: "half-finished, fully loved", c: "#2f6b45", ink: "#fff", r: 7 }
];
const TAPE = ["Prototypes", "Half-ideas", "Weekend builds", "Claude", "Three.js", "GSAP", "Figma", "Vercel", "Late nights", "Side quests"];
const CONFETTI = ["#0a5cff", "#ffd21e", "#b9472f", "#2f6b45", "#f2b6c6", "#2b2577", "#cb7836"];

const host = (href: string) => {
  try {
    const u = new URL(href);
    return u.hostname === "claude.ai" ? "Claude artifact" : u.hostname.replace(/^www\./, "");
  } catch { return href; }
};

const Star = () => (
  <svg className="pg-tape__star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z" /></svg>
);

export default function PlayRoom() {
  const root = useRef<HTMLDivElement>(null);
  const desk = useRef<HTMLDivElement>(null);
  const switchRef = useRef<HTMLDivElement>(null);
  const drags = useRef<Draggable[]>([]);
  const [tidy, setTidy] = useState(false);
  const [secs, setSecs] = useState(0);

  // how long the visitor has been in the room
  useEffect(() => {
    const t0 = Date.now();
    const id = window.setInterval(() => setSecs(Math.floor((Date.now() - t0) / 1000)), 1000);
    return () => window.clearInterval(id);
  }, []);
  const clock = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;

  // click any empty space in the room and a little cluster of colour blooms there
  const bloom = (clientX: number, clientY: number) => {
    const hero = root.current?.querySelector<HTMLElement>(".pg-hero");
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = hero.getBoundingClientRect();
    const n = gsap.utils.random(8, 13, 1);
    for (let i = 0; i < n; i++) {
      const dot = document.createElement("span");
      const size = gsap.utils.random(6, 22, 1);
      dot.className = "pg-bloom";
      dot.style.cssText = `left:${clientX - r.left - size / 2}px;top:${clientY - r.top - size / 2}px;width:${size}px;height:${size}px;background:${CONFETTI[i % CONFETTI.length]}`;
      hero.appendChild(dot);
      const a = (i / n) * Math.PI * 2 + gsap.utils.random(-0.3, 0.3), d = gsap.utils.random(28, 110);
      gsap.timeline({ onComplete: () => dot.remove() })
        .fromTo(dot, { scale: 0 }, { scale: 1, x: Math.cos(a) * d, y: Math.sin(a) * d, duration: 0.6, ease: "expo.out" })
        .to(dot, { y: `-=${gsap.utils.random(30, 70)}`, autoAlpha: 0, scale: 0.4, duration: 1.4, ease: "power1.in" }, 0.9);
    }
  };
  const onHeroDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("a, button, h1, p, canvas, .pg-sticker")) return;
    bloom(e.clientX, e.clientY);
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(
      // "any" always matches: matchMedia only runs this when at least one condition is true,
      // and the entrance must run on every screen, not just wide ones with a mouse
      { any: "all", fine: "(pointer: fine) and (min-width: 900px)", calm: "(prefers-reduced-motion: reduce)" },
      (ctx) => {
        const { fine, calm } = ctx.conditions as { fine: boolean; calm: boolean };
        const cards = gsap.utils.toArray<HTMLElement>(".pg-card", desk.current);

        // the desk starts messy only where cards can be picked up
        if (fine && !calm) {
          desk.current!.classList.remove("is-tidy");
          cards.forEach((c, i) => gsap.set(c, { rotation: SCATTER[i % SCATTER.length].r }));
        } else {
          desk.current!.classList.add("is-tidy");
        }

        // 1. the title lands letter by letter from all over the room, and the stickers drop
        //    onto the floor. It waits for the entry loader to lift, so the visitor sees it.
        const title = root.current!.querySelector<HTMLElement>(".pg-hero__title");
        const split = title ? SplitText.create(title, { type: "words,chars", charsClass: "pg-char", wordsClass: "pg-word" }) : null;
        const stickers = gsap.utils.toArray<HTMLElement>(".pg-sticker", root.current);
        let entered = false;
        const enter = () => {
          if (entered || calm) return;
          entered = true;
          ctx.add(() => {
            // explicit start and end, so the letters always come to rest upright and in place;
            // the hover hop (a CSS transition) switches on only once they have landed
            if (split) gsap.fromTo(split.chars,
              { x: () => gsap.utils.random(-420, 420), y: () => gsap.utils.random(-260, 200), rotation: () => gsap.utils.random(-160, 160), scale: 0.2, autoAlpha: 0 },
              { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 1.15, ease: "expo.out", stagger: { each: 0.03, from: "random" }, delay: 0.1, overwrite: true,
                onComplete: () => { gsap.set(split.chars, { clearProps: "transform" }); title?.classList.add("is-landed"); } });
            gsap.fromTo(stickers,
              { y: -320, rotation: () => gsap.utils.random(-50, 50), autoAlpha: 0 },
              { y: 0, rotation: (i: number) => STICKERS[i % STICKERS.length].r, autoAlpha: 1, duration: 1.1, ease: "bounce.out", stagger: 0.12, delay: 0.6, overwrite: true });
          });
        };
        if (calm) title?.classList.add("is-landed");
        const flags = window as LoaderFlags;
        if (flags.__ldLift || flags.__ldDone) enter();
        else window.addEventListener("ld:lift", enter, { once: true });

        if (fine && !calm) {
          // stickers and cards can be picked up and thrown
          Draggable.create(stickers, { type: "x,y", bounds: root.current!.querySelector(".pg-hero"), inertia: true, edgeResistance: 0.6, zIndexBoost: true });
          drags.current = Draggable.create(cards, {
            type: "x,y", bounds: desk.current, inertia: true, edgeResistance: 0.7, minimumMovement: 6, zIndexBoost: true,
            onPress() { gsap.to(this.target, { scale: 1.05, duration: 0.2, ease: "power2.out" }); },
            onRelease() { gsap.to(this.target, { scale: 1, duration: 0.45, ease: "power3.out" }); }
          });
        }

        // cards tilt toward the pointer and catch the light
        const off: (() => void)[] = [];
        if (fine && !calm) {
          cards.forEach((card) => {
            const tilt = card.querySelector<HTMLElement>(".pg-card__tilt")!;
            const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.5, ease: "power3" });
            const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.5, ease: "power3" });
            let rect: DOMRect | null = null;
            const enter = () => { rect = card.getBoundingClientRect(); };
            const move = (e: PointerEvent) => {
              if (!rect) rect = card.getBoundingClientRect();
              const px = (e.clientX - rect.left) / rect.width, py = (e.clientY - rect.top) / rect.height;
              ry((px - 0.5) * 16); rx((0.5 - py) * 14);
              tilt.style.setProperty("--gx", `${px * 100}%`); tilt.style.setProperty("--gy", `${py * 100}%`);
            };
            const leave = () => { rect = null; rx(0); ry(0); };
            card.addEventListener("pointerenter", enter); card.addEventListener("pointermove", move); card.addEventListener("pointerleave", leave);
            off.push(() => { card.removeEventListener("pointerenter", enter); card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", leave); });
          });
        }

        // cards slide up onto the mat the first time the desk scrolls into view
        let io: IntersectionObserver | null = null;
        let unland = () => {};
        if (!calm) {
          // opacity only (not visibility), so the cards stay in the tab order while they wait;
          // tabbing onto one lands them straight away
          const land = gsap.from(cards, { y: 90, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, paused: true });
          const go = () => { land.play(); io?.disconnect(); desk.current?.removeEventListener("focusin", go); };
          io = new IntersectionObserver(([en]) => { if (en.isIntersecting) go(); }, { threshold: 0.15 });
          io.observe(desk.current!);
          const deskEl = desk.current!;
          deskEl.addEventListener("focusin", go);
          unland = () => deskEl.removeEventListener("focusin", go);
        }

        return () => { window.removeEventListener("ld:lift", enter); off.forEach((f) => f()); io?.disconnect(); unland(); split?.revert(); drags.current = []; };
      }
    );
  }, { scope: root });

  // the liquid-glass switch: Flip the cards between the mess and a grid, with a little confetti
  const setMode = (next: boolean) => {
    if (next === tidy || !desk.current) return;
    const cards = gsap.utils.toArray<HTMLElement>(".pg-card", desk.current);
    const state = Flip.getState(cards, { props: "transform" });
    desk.current.classList.toggle("is-tidy", next);
    cards.forEach((c, i) => gsap.set(c, { x: 0, y: 0, rotation: next ? 0 : SCATTER[i % SCATTER.length].r }));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // the cards stay in the layout while they fly, so the desk keeps its height and nothing below jumps
    Flip.from(state, { duration: calm ? 0 : 0.85, ease: "power3.inOut", stagger: 0.04 });
    drags.current.forEach((d) => (next ? d.disable() : d.enable()));
    setTidy(next);
    if (!calm && switchRef.current) burst(switchRef.current);
  };

  const burst = (from: HTMLElement) => {
    const r = from.getBoundingClientRect();
    for (let i = 0; i < 18; i++) {
      const bit = document.createElement("span");
      bit.className = "pg-confetti";
      bit.style.background = CONFETTI[i % CONFETTI.length];
      bit.style.left = `${r.left + r.width / 2}px`; bit.style.top = `${r.top + r.height / 2}px`;
      document.body.appendChild(bit);
      gsap.to(bit, {
        physics2D: { velocity: gsap.utils.random(260, 560), angle: gsap.utils.random(200, 340), gravity: 900 },
        rotation: gsap.utils.random(-360, 360), autoAlpha: 0, duration: 1.3, ease: "none",
        onComplete: () => bit.remove()
      });
    }
  };

  return (
    <div className="pg" ref={root}>
      {/* liquid glass: refraction for the switch (Chromium); other browsers get frosted glass */}
      <svg className="pg-defs" aria-hidden="true" focusable="false">
        <filter id="pg-liquid" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="38" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {/* 1 · the room */}
      <section className="pg-hero" aria-labelledby="pg-title" onPointerDown={onHeroDown}>
        <div className="pg-hero__copy">
          <p className="pg-eyebrow"><i aria-hidden="true" />Playground</p>
          <h1 id="pg-title" className="pg-hero__title">My creative <span className="pg-room">room</span></h1>
          <p className="pg-hero__lead">
            Half-finished ideas, weekend builds and things I made to see if I could. Pick anything up, throw it around, click to open.
          </p>
          <p className="pg-hero__count">
            {playground.length} things on the desk · click the shapes, or any empty space ·{" "}
            <span className="pg-hero__clock">you&rsquo;ve been in the room for {clock}</span>
          </p>
        </div>
        <Toys3D onMiss={bloom} />
        <div className="pg-stickers" aria-hidden="true">
          {STICKERS.map((s, i) => (
            <span key={s.t} className={`pg-sticker pg-sticker--${i + 1}`} style={{ "--c": s.c, "--ink": s.ink, "--r": `${s.r}deg` } as React.CSSProperties}>{s.t}</span>
          ))}
        </div>
      </section>

      {/* 2 · the desk */}
      <section className="pg-deskSec" aria-labelledby="pg-desk-h">
        <div className="pg-deskSec__head">
          <h2 id="pg-desk-h" className="pg-h2">On the desk</h2>
          <div className="pg-switch" ref={switchRef} role="group" aria-label="Desk layout">
            <span className="pg-switch__thumb" style={{ transform: `translateX(${tidy ? 100 : 0}%)` }} aria-hidden="true" />
            <button type="button" aria-pressed={!tidy} onClick={() => setMode(false)}>Messy</button>
            <button type="button" aria-pressed={tidy} onClick={() => setMode(true)}>Tidy</button>
          </div>
        </div>

        <div className="pg-desk is-tidy" ref={desk}>
          {/* things that live on the mat */}
          <svg className="pg-doodad pg-doodad--ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="44" /><path d="M23 70c6 18 26 30 46 28" /></svg>
          <svg className="pg-doodad pg-doodad--pencil" viewBox="0 0 200 24" aria-hidden="true"><rect x="22" y="4" width="150" height="16" rx="2" /><path d="M172 4l24 8-24 8z" /><rect x="6" y="4" width="16" height="16" rx="3" /></svg>
          <svg className="pg-doodad pg-doodad--clip" viewBox="0 0 40 90" aria-hidden="true"><path d="M28 30v38a8 8 0 0 1-16 0V18a12 12 0 0 1 24 0v52a16 16 0 0 1-32 0V34" /></svg>
          <svg className="pg-doodad pg-doodad--squiggle" viewBox="0 0 160 40" aria-hidden="true"><path d="M4 30c16-26 26 22 42 0s26-22 42 0 26 22 42 0 18-14 26-6" /></svg>

          {playground.map((p, i) => {
            const s = SCATTER[i % SCATTER.length];
            return (
              <a
                key={p.href} className="pg-card" href={p.href} target="_blank" rel="noopener noreferrer"
                aria-label={`${p.title}: ${p.desc} Opens in a new tab.`}
                style={{ "--x": `${s.x}%`, "--y": `${s.y}%`, "--c": p.color ?? "#1f2329" } as React.CSSProperties}
                draggable={false}
              >
                <span className="pg-card__tilt">
                  <span className="pg-card__tape" aria-hidden="true" />
                  <span className="pg-card__shot">
                    {p.img && <img src={p.img} alt="" width={960} height={600} loading="lazy" decoding="async" draggable={false} />}
                  </span>
                  <span className="pg-card__meta">
                    <span className="pg-card__tag">{p.tag}</span>
                    <span className="pg-card__go" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M4 10 10 4M5 4h5v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                  </span>
                  <span className="pg-card__t">{p.title}</span>
                  <span className="pg-card__d">{p.desc}</span>
                  <span className="pg-card__host">{host(p.href)}</span>
                  <span className="pg-card__glare" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>
        <p className="pg-note">Pick a card up and throw it. A plain click opens it.</p>
      </section>

      {/* 3 · what the room is made of */}
      <div className="pg-tapes" aria-hidden="true">
        {[0, 1].map((row) => (
          <div key={row} className={`pg-tape pg-tape--${row + 1}`}>
            <div className="pg-tape__track">
              {[0, 1].map((copy) => (
                <span key={copy} className="pg-tape__set">
                  {(row ? [...TAPE].reverse() : TAPE).map((t) => <span key={t} className="pg-tape__item">{t}<Star /></span>)}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 4 · the toy shelf */}
      <section className="pg-shelfSec" aria-labelledby="pg-shelf-h">
        <h2 id="pg-shelf-h" className="pg-h2">Toys on the shelf</h2>
        <p className="pg-sub">Line drawings that answer your pointer. Hover, circle, flick.</p>
        <ul className="pg-shelf">
          <li className="pg-toy"><Keyboard className="pg-toy__fig" intensity={0.6} play /><p>Keyboard<span>hover across the keys</span></p></li>
          <li className="pg-toy"><Turntable className="pg-toy__fig" intensity={0.7} play /><p>Turntable<span>flick across it</span></p></li>
          <li className="pg-toy"><Vault className="pg-toy__fig" intensity={0.6} play /><p>Vault<span>circle the dial to forty</span></p></li>
          <li className="pg-toy"><Laptop className="pg-toy__fig" intensity={0.7} play /><p>Laptop<span>move up and down</span></p></li>
        </ul>
      </section>

      {/* 5 · the quiet version: the same links as a list; hovering one dims the rest */}
      <section className="pg-indexSec" aria-labelledby="pg-index-h">
        <h2 id="pg-index-h" className="pg-h2">The same things, as a list</h2>
        <p className="pg-sub">For when you&rsquo;d rather not throw anything.</p>
        <ul className="pg-index">
          {playground.map((p) => (
            <li key={p.href}>
              <a className="pg-index__row" href={p.href} target="_blank" rel="noopener noreferrer" style={{ "--c": p.color ?? "#1f2329" } as React.CSSProperties}>
                <i className="pg-index__dot" aria-hidden="true" />
                <span className="pg-index__t">{p.title}</span>
                <span className="pg-index__d">{p.desc}</span>
                <span className="pg-index__h">{host(p.href)}</span>
                <svg className="pg-index__go" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M4 10 10 4M5 4h5v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 6 · the doodle wall */}
      <section className="pg-doodleSec" aria-labelledby="pg-doodle-h">
        <h2 id="pg-doodle-h" className="pg-h2">Leave a doodle</h2>
        <p className="pg-sub">Nothing is saved. The ink fades on its own.</p>
        <DoodleWall />
      </section>

      <p className="pg-credits">Toys on the shelf by Hairline (Lucas Markes). 3D toys drawn with three.js.</p>
    </div>
  );
}
