"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLenis } from "lenis/react";

type Group = { key: string; label: string; count: number };

// Jump between the three groups inside My Work. One copy sits beside the
// heading; a second one docks at the bottom of the screen once the first has
// scrolled away, and only while My Work is on screen (it is sticky inside the
// section, so it leaves with it).
export default function WorkSwitch({ groups, dock = false }: { groups: Group[]; dock?: boolean }) {
  const [active, setActive] = useState(groups[0]?.key);
  const [docked, setDocked] = useState(false);
  const inlineRef = useRef<HTMLElement>(null);
  const dockRef = useRef<HTMLElement>(null);
  const lenis = useLenis();

  // which group is under the middle of the screen, and how far through it the reader is
  // (checked on scroll, once a frame; the line reads --at straight from CSS, so nothing re-renders)
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const mid = window.innerHeight * 0.45;
      let found = groups[0]?.key, at = 0;
      for (const g of groups) {
        const r = document.getElementById(`work-${g.key}`)?.getBoundingClientRect();
        if (r && r.top <= mid) { found = g.key; at = Math.min(1, (mid - r.top) / r.height); }
      }
      setActive(found);
      dockRef.current?.style.setProperty("--at", at.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [groups]);

  // the heading row reserves exactly the Resume button's width on the right,
  // so the gaps either side of the switch come out equal
  useEffect(() => {
    if (dock) return;
    const btn = document.querySelector<HTMLElement>(".work__resume");
    const head = inlineRef.current?.closest<HTMLElement>(".work__head");
    if (!btn || !head) return;
    const set = () => {
      const r = btn.getBoundingClientRect();
      head.style.setProperty("--resume-w", `${Math.ceil(r.width)}px`);
      // the title's line box matches the button's height, so both share one centre line
      head.style.setProperty("--resume-h", `${Math.round(r.height)}px`);
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(btn);
    return () => ro.disconnect();
  }, [dock]);

  // the dock shows once the inline switch has scrolled up out of view
  useEffect(() => {
    if (!dock) return;
    const el = document.querySelector<HTMLElement>(".wswitch--inline");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setDocked(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, [dock]);

  const go = (key: string) => {
    const el = document.getElementById(`work-${key}`);
    if (!el) return;
    setActive(key);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) lenis.scrollTo(el, { offset: -28, duration: reduce ? 0 : 1.1, immediate: reduce });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const pills = (id: string) =>
    groups.map((g) => {
      const on = active === g.key;
      return (
        <button
          key={g.key}
          type="button"
          className={`wswitch__btn${on ? " is-on" : ""}`}
          aria-current={on ? "true" : undefined}
          tabIndex={dock && !docked ? -1 : undefined}
          onClick={() => go(g.key)}
        >
          {on && (
            <motion.span layoutId={`wswitch-${id}`} className="wswitch__thumb" transition={{ type: "spring", duration: 0.4, bounce: 0 }} aria-hidden />
          )}
          <span className="wswitch__label">{g.label}</span>
          <span className="wswitch__n" aria-label={`${g.count} projects`}>{g.count}</span>
          {dock && <span className="wswitch__at" aria-hidden />}
        </button>
      );
    });

  if (!dock) {
    return (
      <nav ref={inlineRef} className="wswitch wswitch--inline" aria-label="Jump to a group of work">
        {pills("inline")}
      </nav>
    );
  }
  return (
    <div className="wswitch-dock" aria-hidden={!docked}>
      <nav ref={dockRef} className={`wswitch wswitch--dock${docked ? " is-shown" : ""}`} aria-label="Jump to a group of work, floating">
        {pills("dock")}
      </nav>
    </div>
  );
}
