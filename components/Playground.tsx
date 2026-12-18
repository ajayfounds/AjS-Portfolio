"use client";

import Reveal from "./Reveal";
import { playground } from "@/lib/data";

const host = (href: string) => {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
};

export default function Playground() {
  return (
    <section className="play" id="playground">
      <Reveal className="section-head section-head--flush">
        <h2 className="section-head__title">Playground</h2>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="play__sub">side builds, experiments and things I made for fun</p>
      </Reveal>

      {playground.length === 0 ? (
        <Reveal delay={0.1}>
          <div className="play__empty">
            <p className="play__empty-title">New things are on the way</p>
            <p className="play__empty-text">I&apos;m putting the first links up here soon.</p>
          </div>
        </Reveal>
      ) : (
        <ul className="play__grid">
          {playground.map((it, i) => (
            <Reveal as="li" key={it.href} delay={0.06 + i * 0.05}>
              <a className="play__card" href={it.href} target="_blank" rel="noopener noreferrer" data-link>
                <span className="play__top">
                  {it.tag && <span className="play__tag">{it.tag}</span>}
                  <span className="play__arrow" aria-hidden>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M4 10 10 4M5 4h5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
                <span className="play__title">{it.title}</span>
                <span className="play__desc">{it.desc}</span>
                <span className="play__host">{host(it.href)}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Reveal>
          ))}
        </ul>
      )}
    </section>
  );
}
