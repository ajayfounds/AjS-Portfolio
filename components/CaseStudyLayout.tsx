"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AskLLM from "./AskLLM";
import ProjectDock from "./ProjectDock";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export type Toc = { id: string; num: string; label: string; sub?: boolean; star?: boolean };

// A small hand-drawn star that marks the design sections in the contents list.
function TocStar() {
  return (
    <svg className="cs-toc-star" viewBox="0 0 24 24" aria-hidden>
      <path d="M12 2.8c.5 0 .9.3 1.1.8l2 4.6 5 .5c.5 0 .9.4 1 .8.2.5 0 1-.3 1.3l-3.8 3.4 1.1 4.9c.1.5-.1 1-.5 1.2-.4.3-.9.3-1.3.1L12 17.8l-4.3 2.6c-.4.2-.9.2-1.3-.1-.4-.3-.6-.7-.5-1.2L7 14.2 3.2 10.8c-.4-.3-.5-.8-.3-1.3.1-.4.5-.8 1-.8l5-.5 2-4.6c.2-.5.6-.8 1.1-.8Z" />
      <circle cx="9.6" cy="10.4" r=".9" className="cs-toc-star__eye" />
      <circle cx="14.4" cy="10.4" r=".9" className="cs-toc-star__eye" />
      <path d="M10.4 13c.9.8 2.3.8 3.2 0" className="cs-toc-star__smile" />
    </svg>
  );
}


// Sticky table-of-contents rail + scrollspy, wrapping the case-study body.
export default function CaseStudyLayout({
  toc,
  accent,
  className,
  children
}: {
  toc: Toc[];
  accent: string;
  /** extra classes on the page root, e.g. the rachelchen.tech theme (lib/rcFonts) */
  className?: string;
  children: React.ReactNode;
}) {
  const [active, setActive] = useState(toc[0]?.id);
  // the image currently opened full-screen, and whether it's fitted or 1:1
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);
  const [actualSize, setActualSize] = useState(false);
  // hamburger drawer — on mobile this holds the only copy of the TOC
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);

  // the contents box's left edge fills as you read; re-measured as images arrive
  useGSAP(() => {
    const body = root.current?.querySelector<HTMLElement>(".cs__body");
    if (!body) return;
    gsap.fromTo(".cs__toc-fill", { scaleY: 0 }, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: { trigger: body, start: "top top", end: "bottom bottom", scrub: 0.3 }
    });
    let t = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(t);
      t = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    ro.observe(body);
    return () => { window.clearTimeout(t); ro.disconnect(); };
  }, { scope: root });

  // lock scroll while the menu drawer is open, and close on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);
  // close the drawer whenever the route changes (navigation succeeded)
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  // Tap any case-study image to open it full-screen. The plates in particular
  // carry small callout text that can't be read at phone width, and this keeps
  // reading them optional instead of forcing the page to scroll sideways.
  useEffect(() => {
    const body = document.querySelector<HTMLElement>(".cs__body");
    if (!body) return;
    const onClick = (e: MouseEvent) => {
      const img = (e.target as HTMLElement).closest<HTMLImageElement>(
        ".cs-plate img, .cs-shot img, .cs-full__frame img, .cs-wide img"
      );
      if (!img) return;
      e.preventDefault();
      setActualSize(false);
      setZoom({ src: img.currentSrc || img.src, alt: img.alt });
    };
    body.addEventListener("click", onClick);
    return () => body.removeEventListener("click", onClick);
  }, []);

  // while open: escape closes it, and the page behind shouldn't scroll
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [zoom]);

  useEffect(() => {
    const secs = toc
      .map((t) => document.getElementById(t.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-18% 0px -72% 0px", threshold: 0 }
    );
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [toc]);

  return (
    <div className={`cs${className ? ` ${className}` : ""}`} id="cs-top" ref={root} style={{ "--cs-accent": accent } as React.CSSProperties}>
      <aside className="cs__rail">
        <div className="cs__rail-inner">
          <Link href="/" className="cs__home" aria-label="Back to home">
            <span className="cs__home-arrow" aria-hidden>←</span>
            <span className="cs__home-label">Home</span>
          </Link>
          <div className="cs__toc-box">
            <span className="cs__toc-track" aria-hidden><span className="cs__toc-fill" /></span>
            <p className="cs__toc-head">Table of Contents</p>
            <nav className="cs__toc">
              {toc.map((t) => (
                <a
                  key={t.id}
                  href={`#${t.id}`}
                  className={`cs__toc-link${active === t.id ? " is-active" : ""}${t.sub ? " cs__toc-link--sub" : ""}${t.star ? " has-star" : ""}`}
                >
                  {t.star && <TocStar />}
                  <span className="cs__toc-label">{t.label}</span>
                </a>
              ))}
            </nav>
          </div>
          <a href="#cs-top" className="cs__backtop">
            <span aria-hidden>↑</span> Back to top
          </a>
        </div>
      </aside>
      <div className="cs__body">{children}</div>
      <AskLLM />

      <ProjectDock />

      {/* Hamburger — fixed top-right. On mobile the sticky TOC rail collapses
          and the drawer carries the only copy of the Table of Contents. */}
      <button
        className={`cs-burger${menuOpen ? " is-open" : ""}`}
        onClick={() => setMenuOpen((v) => !v)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="cs-menu"
      >
        <span className="cs-burger__box" aria-hidden>
          <span /><span /><span />
        </span>
      </button>

      {menuOpen && (
        <div className="cs-menu__backdrop" onClick={() => setMenuOpen(false)} aria-hidden />
      )}
      <aside
        id="cs-menu"
        className={`cs-menu${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="cs-menu__head">
          <p className="cs-menu__kicker">Table of Contents</p>
          <button className="cs-menu__close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="cs-menu__toc" aria-label="Sections">
          {toc.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              className={`cs-menu__toc-link${active === t.id ? " is-active" : ""}${t.sub ? " cs-menu__toc-link--sub" : ""}${t.star ? " has-star" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {t.star && <TocStar />}
              <span className="cs-menu__toc-label">{t.label}</span>
            </a>
          ))}
        </nav>
      </aside>

      {zoom && (
        <div
          className="cs-zoom"
          role="dialog"
          aria-modal="true"
          aria-label={zoom.alt || "Enlarged image"}
          onClick={() => setZoom(null)}
        >
          <button className="cs-zoom__close" onClick={() => setZoom(null)} aria-label="Close">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden><path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
          <img
            className={actualSize ? "is-actual" : "is-fit"}
            src={zoom.src}
            alt={zoom.alt}
            onClick={(e) => {
              e.stopPropagation();
              setActualSize((v) => !v);
            }}
          />
          <p className="cs-zoom__hint">
            {actualSize ? "Tap the image to fit · drag to pan" : "Tap the image to zoom in"}
          </p>
        </div>
      )}
    </div>
  );
}
