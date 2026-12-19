"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import Logo from "./Logo";
import PhotoBurst from "./PhotoBurst";
import {
  aboutIntro,
  communities,
  favorites,
  funStack,
  funBlurb,
  journeyQuotes,
  experience,
  expSlug
} from "@/lib/data";
import { useRouter } from "next/navigation";

// "A few of my favorite things" — one category at a time, arrows cycle categories,
// cards get a 3D coverflow tilt + idle float
function FaveDeck() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const trackRef = useRef<HTMLDivElement>(null);
  const rafTilt = useRef<number | undefined>(undefined);
  const cat = favorites[active];

  // tilt each card in 3D based on its distance from the track centre (coverflow)
  const updateTilt = () => {
    const el = trackRef.current;
    if (!el) return;
    const w = el.clientWidth || 1;
    const mid = el.scrollLeft + w / 2;
    el.querySelectorAll<HTMLElement>(".book").forEach((card) => {
      const c = card.offsetLeft + card.offsetWidth / 2;
      const d = Math.max(-1, Math.min(1, ((c - mid) / w) * 1.25));
      card.style.setProperty("--ry", (d * -15).toFixed(2) + "deg");
      card.style.setProperty("--sc", (1 - Math.abs(d) * 0.07).toFixed(3));
      card.style.setProperty("--ty", (Math.abs(d) * 10).toFixed(1) + "px");
    });
  };

  const onScroll = () => {
    if (rafTilt.current) return;
    rafTilt.current = requestAnimationFrame(() => {
      rafTilt.current = undefined;
      updateTilt();
    });
  };

  // re-tilt whenever the active category (and its track) changes, and on resize
  useEffect(() => {
    const id = requestAnimationFrame(updateTilt);
    window.addEventListener("resize", updateTilt);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", updateTilt);
    };
  }, [active]);

  const go = (d: number) => {
    setDir(d);
    setActive((a) => (a + d + favorites.length) % favorites.length);
  };

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 56 : -56 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -56 : 56 })
  };

  return (
    <div className="favedeck">
      <div className="favedeck__row">
        <button className="carousel__arrow" onClick={() => go(-1)} aria-label="Previous category">←</button>
        <div className="favedeck__stage">
          <AnimatePresence custom={dir} initial={false}>
            <motion.div
              key={cat.label}
              custom={dir}
              className="favedeck__panel"
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.34, ease: [0.23, 1, 0.32, 1] }}
              onAnimationComplete={() => requestAnimationFrame(updateTilt)}
            >
              <h3 className="favedeck__title">{cat.label}</h3>
              <div
                className={`carousel__track favedeck__track${cat.square ? " is-square" : ""}`}
                ref={trackRef}
                onScroll={onScroll}
              >
                {cat.items.map((f) => (
                  <article className="book" key={f.title}>
                    <div className="book__cover">
                      <img
                        src={f.img}
                        alt={f.title}
                        loading="lazy"
                        draggable={false}
                        onError={(e) => (e.currentTarget.style.visibility = "hidden")}
                      />
                    </div>
                    <h4 className="book__title">{f.title}</h4>
                    {f.note && <p className="book__author">{f.note}</p>}
                  </article>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <button className="carousel__arrow" onClick={() => go(1)} aria-label="Next category">→</button>
      </div>
    </div>
  );
}

// Line-icon glyphs for the journey quote tabs (Iconify-style outline set)
function TabIcon({ k }: { k: "idea" | "star" | "flame" | "search" }) {
  const s = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (k === "idea") return (
    <svg {...s}>
      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.4 1 1 1 1.7V17h6v-.6c0-.7.4-1.3 1-1.7A7 7 0 0 0 12 2z" />
      <path d="M18.5 3.5l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z" strokeWidth={1.2} />
    </svg>
  );
  if (k === "star") return (
    <svg {...s}>
      <polygon points="12 3 14.7 9 21 9.6 16.2 13.9 17.6 20 12 16.9 6.4 20 7.8 13.9 3 9.6 9.3 9" />
    </svg>
  );
  if (k === "flame") return (
    <svg {...s}>
      <path d="M12 2s.5 3 2.5 5c2 2 4 3.5 4 7a6.5 6.5 0 0 1-13 0c0-2 .8-3.4 1.8-4.7.4-.6.7-1.3.7-2 0 0 3-.5 4-5.3z" />
      <path d="M12 12s.2 1.5 1.2 2.4c.8.7 1.8 1.2 1.8 2.6a3 3 0 1 1-6 0c0-1.2.7-1.8 1.2-2.4S12 12 12 12z" />
    </svg>
  );
  return (
    <svg {...s}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20.5 20.5-4.35-4.35M11 8v6M8 11h6" />
    </svg>
  );
}

// "Journey so far" — click a chip to swap the highlighted role card
function Journey() {
  const [active, setActive] = useState(0);
  const [quote, setQuote] = useState(0);
  const q = journeyQuotes[quote];
  const router = useRouter();
  // active role first (big), the rest follow (mini) — reorder drives the FLIP
  const ordered = [experience[active], ...experience.filter((_, i) => i !== active)];

  return (
    // 2 × 2 grid: title | tabs on row 1, cards | quote on row 2.
    // DOM order (title → cards → tabs → panel) keeps mobile single-column flow
    // natural: read heading → browse timeline → see quote panel below.
    <div className="journey">
      <Reveal className="journey__cell journey__cell--title">
        <h2 className="journey__title">
          <span className="journey__vinyl" aria-hidden>
            <span className="journey__vinyl-disc" />
            <span className="journey__vinyl-arm" />
          </span>
          Journey so far
        </h2>
      </Reveal>

      <motion.div className="journey__stack journey__cell--stack" layout>
        {ordered.map((e, pos) => {
          const isBig = pos === 0;
          const realIdx = experience.indexOf(e);
          return (
            <motion.button
              layout
              key={e.org}
              type="button"
              onClick={() => (isBig ? router.push(`/experience#${expSlug(e.org)}`) : setActive(realIdx))}
              aria-label={isBig ? `${e.org.split(" · ")[0]}, ${e.role}. Open this role on the Experience page` : `Show ${e.short}, ${e.role}`}
              className={`journey__slot ${isBig ? "is-big" : "is-mini"}`}
              style={{ "--accent": e.accent, "--chip-fg": e.fg } as React.CSSProperties}
              transition={{ layout: { duration: 0.55, ease: [0.23, 1, 0.32, 1] } }}
            >
              {isBig ? (
                <motion.div layout="position" className="journey__bigInner">
                  <span className="journey__bigLogo" aria-hidden>
                    <Logo src={e.logo} glyph={e.icon} />
                  </span>
                  <h3 className="journey__role">{e.org.split(" · ")[0]}</h3>
                  <p className="journey__sub">{e.role}</p>
                  <p className="journey__blurb">{e.blurb}</p>
                  <span className="journey__bigFoot">
                    <span className="journey__period">{e.period}</span>
                    <span className="journey__open">See the full role <span aria-hidden="true">→</span></span>
                  </span>
                </motion.div>
              ) : (
                <motion.div layout="position" className="journey__miniInner">
                  <span className="journey__mini-icon" aria-hidden>
                    <Logo src={e.logo} glyph={e.icon} />
                  </span>
                  <span className="journey__mini-text">
                    <span className="journey__mini-name">{e.short}</span>
                    <span className="journey__mini-role">{e.role}</span>
                  </span>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </motion.div>

      <Reveal delay={0.1} className="journey__cell journey__cell--quote">
        <div className="journey__panel">
          <div
            className="journey__tabs" role="tablist" aria-label="Things I believe about design"
            onKeyDown={(e) => {
              // arrow keys move between tabs, like any tab bar
              const n = journeyQuotes.length;
              const next = e.key === "ArrowRight" ? (quote + 1) % n : e.key === "ArrowLeft" ? (quote - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
              if (next < 0) return;
              e.preventDefault(); setQuote(next);
              (e.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[next])?.focus();
            }}
          >
            {journeyQuotes.map((q, i) => (
              <button
                key={q.iconKey}
                role="tab"
                id={`jq-tab-${i}`}
                aria-selected={i === quote}
                aria-controls="jq-panel"
                tabIndex={i === quote ? 0 : -1}
                title={q.alt}
                className={`journey__tab${i === quote ? " is-active" : ""}`}
                onClick={() => setQuote(i)}
              >
                {i === quote && <motion.span layoutId="journey-thumb" className="journey__thumb" transition={{ type: "spring", bounce: 0, duration: 0.4 }} />}
                <span className="journey__tabIcon"><TabIcon k={q.iconKey} /></span>
                <span className="journey__tabLabel">{q.alt}</span>
              </button>
            ))}
          </div>
          <div className="journey__quote" id="jq-panel" role="tabpanel" aria-labelledby={`jq-tab-${quote}`}>
            {/* the sun climbs a little with each belief: the journey, drawn in the page's own tones */}
            <svg className="jq-land" viewBox="0 0 600 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
              <circle className="jq-sun" cx={140 + quote * 105} cy={124 - quote * 20} r="24" />
              <path className="jq-hill jq-hill--3" d="M0 168 C90 120 170 138 250 126 C340 112 420 70 600 104 V260 H0Z" />
              <path className="jq-hill jq-hill--2" d="M0 198 C110 160 200 186 300 168 C400 150 470 132 600 150 V260 H0Z" />
              <path className="jq-path" d="M330 260 C340 236 300 226 318 210 C336 194 380 196 372 180" />
              <path className="jq-hill jq-hill--1" d="M0 232 C120 206 230 226 330 216 C440 206 520 196 600 206 V260 H0Z" />
            </svg>
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={q.iconKey} className="jq-body"
                initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
              >
                <blockquote className="jq-text">
                  {q.lead}<em>{q.emph}</em>{q.tail}
                </blockquote>
              </motion.figure>
            </AnimatePresence>
            <p className="jq-count" aria-hidden="true">{quote + 1} of {journeyQuotes.length}</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

export default function About() {
  return (
    <div className="about-page">
      {/* Intro */}
      <Reveal className="section-head section-head--flush">
        <h2 className="section-head__title">About Me</h2>
      </Reveal>
      <Reveal>
        <p className="about__greeting">
          {aboutIntro.greeting}
          <span className="about__quack" title="certified overthinker" aria-label="certified overthinker">🦆</span>
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <div className="about__intro">
          <p>{aboutIntro.paragraphs[0]}</p>
        </div>
      </Reveal>

      {/* Things I do for fun — photo ring on top, heading + blurb beneath */}
      <section className="about__block about__block--center">
        <Reveal>
          <PhotoBurst photos={funStack} />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="about__display">Things I do for fun</h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="about__displaySub">{funBlurb}</p>
        </Reveal>
      </section>

      {/* Hobbies list */}
      <Reveal delay={0.05}>
        <div className="about__intro about__intro--gap">
          <p>{aboutIntro.paragraphs[1]}</p>
          <ul className="about__hobbies">
            {aboutIntro.hobbies.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <p>{aboutIntro.closing}</p>
        </div>
      </Reveal>

      {/* Journey so far */}
      <section className="about__block">
        <Journey />
      </section>

      {/* Communities */}
      <section className="about__block">
        <Reveal>
          <h2 className="about__eyebrow">My Communities</h2>
        </Reveal>
        <ul className="communities">
          {communities.map((c, i) => (
            <Reveal as="li" key={c.name} className="community" delay={i * 0.06}>
              <div className="community__head">
                <span className="community__icon" aria-hidden>
                  {c.logo ? <Logo src={c.logo} glyph={c.icon} /> : c.icon}
                </span>
                <h3 className="community__name">{c.name}</h3>
              </div>
              {c.desc && <p className="community__desc">{c.desc}</p>}
              <div className={`community__media${c.img ? "" : " community__media--empty"}`}>
                {c.img && <img src={c.img} alt={c.name} loading="lazy" />}
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Favorite things */}
      <section className="about__block about__block--center">
        <Reveal>
          <h2 className="about__eyebrow about__eyebrow--center">A Few of My Favorite Things</h2>
        </Reveal>
        <FaveDeck />
      </section>
    </div>
  );
}
