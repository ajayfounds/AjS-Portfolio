"use client";

/**
 * Background loading, in the order a visitor needs things:
 *   1. the entry loader brings in the page they landed on (Loader.tsx)
 *   2. then the rest of that page's media finishes
 *   3. then, one project at a time in the order the work appears on Home, every
 *      case study's images (top to bottom) and then its videos are pulled into the
 *      browser cache, followed by the other site pages.
 * So when someone opens a case study, its visuals are already on disk.
 *
 * Polite by design: a few files at a time, low fetch priority, pauses while the tab
 * is hidden, waits for the page's own screen boards, stops on data-saver or 2G, and skips
 * video on slow connections. Phones skip it altogether: every project's images and videos
 * are well over 50 MB, which slowed the page being read and could make the browser drop it.
 */

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { projects, workGroups } from "@/lib/data";
import { onPhone } from "@/lib/device";

type Conn = { saveData?: boolean; effectiveType?: string };
const conn = () => (navigator as Navigator & { connection?: Conn }).connection;

function routes(): string[] {
  const order = new Map(workGroups.map((g, i) => [g.key, i]));
  const work = projects
    .filter((p) => !p.hidden && !p.locked)
    .map((p, i) => ({ p, i, href: p.caseHref ?? (p.href.startsWith("/work/") ? p.href : "") }))
    .filter((x) => x.href)
    .sort((a, b) => (order.get(a.p.group!) ?? 99) - (order.get(b.p.group!) ?? 99) || (a.p.rank ?? 1e3) - (b.p.rank ?? 1e3) || a.i - b.i)
    .map((x) => x.href);
  return Array.from(new Set([...work, "/about", "/experience", "/skills", "/playground"]));
}

const seen = new Set<string>();
const idle = () => new Promise<void>((r) => ("requestIdleCallback" in window ? requestIdleCallback(() => r(), { timeout: 2000 }) : setTimeout(r, 300)));
const visible = () => new Promise<void>((r) => {
  if (document.visibilityState === "visible") return r();
  const on = () => { if (document.visibilityState === "visible") { document.removeEventListener("visibilitychange", on); r(); } };
  document.addEventListener("visibilitychange", on);
});

type Item = { kind: "img"; src: string; srcset?: string; sizes?: string } | { kind: "video"; src: string };

/* everything visual on a page, in document order */
function itemsFrom(html: string, base: string): Item[] {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const out: Item[] = [];
  const abs = (u: string) => new URL(u, base).href;
  const webm = document.createElement("video").canPlayType("video/webm") !== "";
  doc.querySelectorAll<HTMLElement>("img, video, [style*='background-image']").forEach((el) => {
    if (el instanceof HTMLImageElement) {
      const src = el.getAttribute("src");
      if (src && !src.startsWith("data:")) out.push({ kind: "img", src: abs(src), srcset: el.getAttribute("srcset") ?? undefined, sizes: el.getAttribute("sizes") ?? undefined });
    } else if (el instanceof HTMLVideoElement) {
      const poster = el.getAttribute("poster");
      if (poster) out.push({ kind: "img", src: abs(poster) });
      const sources = Array.from(el.querySelectorAll("source"));
      const pick = sources.find((s) => (webm ? true : !/webm/.test(s.type))) ?? sources[0];
      const src = pick?.getAttribute("src") ?? el.getAttribute("src");
      // a long film buffers on its own page instead
      if (src && !el.hasAttribute("data-late")) out.push({ kind: "video", src: abs(src) });
    } else {
      const m = /url\(["']?([^"')]+)["']?\)/.exec(el.style.backgroundImage);
      if (m) out.push({ kind: "img", src: abs(m[1]) });
    }
  });
  return out;
}

function loadImg(it: Extract<Item, { kind: "img" }>) {
  return new Promise<void>((r) => {
    const img = new Image();
    (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = "low";
    img.decoding = "async";
    img.onload = img.onerror = () => r();
    // same srcset and sizes as the page, so the browser picks the same file it will use there
    if (it.sizes) img.sizes = it.sizes;
    if (it.srcset) img.srcset = it.srcset;
    img.src = it.src;
  });
}
const loadVideo = (src: string) =>
  fetch(src, { priority: "low", credentials: "same-origin" } as RequestInit).then((r) => r.blob()).then(() => undefined, () => undefined);

async function pool<T>(list: T[], n: number, run: (t: T) => Promise<void>) {
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, list.length) }, async () => {
    while (i < list.length) { const t = list[i++]; await visible(); await run(t); }
  }));
}

export default function Prefetcher() {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    const c = conn();
    if (onPhone() || c?.saveData || /(^|-)2g$/.test(c?.effectiveType ?? "")) return;
    const slow = c?.effectiveType === "3g";

    const run = async () => {
      // 2. let the current page finish first
      const pending = Array.from(document.images).filter((i) => !i.complete);
      await Promise.race([
        Promise.all(pending.map((i) => new Promise((r) => { i.addEventListener("load", r, { once: true }); i.addEventListener("error", r, { once: true }); }))),
        new Promise((r) => setTimeout(r, 8000))
      ]);
      for (let i = 0; i < 40 && document.querySelector('iframe[data-board="wait"]'); i++) await new Promise((r) => setTimeout(r, 250));
      await idle();
      // 3. every other page, in order
      for (const route of routes()) {
        if (cancelled) return;
        if (route === location.pathname) continue;
        router.prefetch(route); // the page's code, so the route itself opens instantly
        let html = "";
        try { html = await (await fetch(route, { priority: "low" } as RequestInit)).text(); } catch { continue; }
        const items = itemsFrom(html, location.origin).filter((it) => !seen.has(it.src) && (seen.add(it.src), true));
        await pool(items.filter((i): i is Extract<Item, { kind: "img" }> => i.kind === "img"), 4, loadImg);
        if (!slow) await pool(items.filter((i) => i.kind === "video"), 1, (v) => loadVideo(v.src));
        await idle();
      }
    };

    // 1. start only once the entry loader has lifted
    const start = () => { if (!cancelled) void run(); };
    if ((window as Window & { __ldDone?: boolean }).__ldDone) start();
    else window.addEventListener("ld:done", start, { once: true });
    return () => { cancelled = true; window.removeEventListener("ld:done", start); };
  }, [router]);

  return null;
}
