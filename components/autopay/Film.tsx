"use client";

/**
 * The whole case as one narrated film (public/case/autopay/film.mp4, the supplied file as it is).
 * It never plays by itself. To start fast it is left out of the entry loader and the background
 * prefetcher; once the page is up it buffers quietly (on a phone, only its opening until it comes near), and the
 * file opens with its index, so about 0.4 MB is enough to start.
 * The list beside it only names what the film covers, in order. It doesn't drive the player.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { onPhone } from "@/lib/device";

const SRC = "/case/autopay/film.mp4?v=2"; // raise v when the file changes, or a browser keeps the old one
const POSTER = "/case/autopay/film-poster.webp";
const LENGTH = 179; // seconds, used until the browser has read the file

const PARTS = [
  { at: 0, t: "Problem" },
  { at: 33.95, t: "Evidence of the problem" },
  { at: 55.35, t: "Decisions taken" },
  { at: 91.35, t: "Design solution" },
  { at: 106.4, t: "Challenges and trade\u2060-\u2060offs" },
  { at: 140.05, t: "Before vs after" },
  { at: 149.55, t: "Impact" },
  { at: 161.3, t: "Business metrics" }
];
const partAt = (s: number) => PARTS.reduce((n, p, i) => (s >= p.at - 0.05 ? i : n), 0);

const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "square", strokeLinejoin: "miter" } as const;
const Svg = ({ children }: { children: React.ReactNode }) => <svg viewBox="0 0 24 24" aria-hidden {...line}>{children}</svg>;

export default function Film() {
  const video = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLInputElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [waiting, setWaiting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const target = useRef<number | null>(null);
  const resume = useRef(false);
  const quietTimer = useRef(0);

  const length = () => { const d = video.current?.duration; return d && isFinite(d) ? d : LENGTH; };

  // the bar is moved directly, once a frame, so playing never re-renders the page
  const paint = useCallback((s: number) => {
    const el = bar.current;
    if (!el) return;
    const p = Math.min(1, s / length());
    el.value = String(p * 1000);
    el.style.setProperty("--p", String(p));
    el.setAttribute("aria-valuetext", `${Math.round(p * 100)}% through, ${PARTS[partAt(s)].t}`);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let id = 0;
    const tick = () => {
      const v = video.current;
      if (v && target.current === null) paint(v.currentTime);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, paint]);

  // buffer ahead of the click, after the page itself has loaded
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    let io: IntersectionObserver | undefined;
    const buffer = () => { if (v.preload !== "auto") { v.preload = "auto"; if (v.readyState === 0 && v.networkState !== v.NETWORK_LOADING && v.paused) v.load(); } };
    const go = () => {
      const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      if (saver) return;
      if (!onPhone()) return buffer();
      if (v.preload === "none") v.preload = "metadata"; // the file's index and first frames now, the rest when it's near
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { buffer(); io?.disconnect(); } }, { rootMargin: "150% 0px" });
      io.observe(v);
    };
    if ((window as Window & { __ldDone?: boolean }).__ldDone) go();
    else window.addEventListener("ld:done", go, { once: true });
    return () => { io?.disconnect(); window.removeEventListener("ld:done", go); };
  }, []);

  // scrolled past: hold it, rather than leave a voice talking off screen
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting && !v.paused) v.pause(); });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  // while it plays and nobody is pointing at it, the controls step aside
  const stir = useCallback(() => {
    setQuiet(false);
    window.clearTimeout(quietTimer.current);
    quietTimer.current = window.setTimeout(() => {
      if (!box.current?.querySelector(".apf__ctl :focus-visible")) setQuiet(true);
    }, 2600);
  }, []);
  useEffect(() => {
    if (playing) stir();
    else { window.clearTimeout(quietTimer.current); setQuiet(false); }
    return () => window.clearTimeout(quietTimer.current);
  }, [playing, stir]);

  const play = () => {
    const v = video.current;
    if (!v) return;
    setFailed(false);
    if (v.error) v.load();
    // an interrupted play() is not a failure; a file that can't load reports through onError
    v.play().catch(() => {});
  };
  const toggle = () => { const v = video.current; if (v) { if (v.paused) play(); else v.pause(); } };

  // one seek at a time: while the browser finds a frame, only the newest position is kept
  const seek = (s: number) => {
    const v = video.current;
    if (!v) return;
    paint(s);
    if (v.readyState < 1) {
      if (target.current === null) {
        v.addEventListener("loadedmetadata", () => { const t = target.current; target.current = null; if (t !== null) v.currentTime = t; }, { once: true });
        if (v.preload === "none") { v.preload = "auto"; v.load(); }
      }
      target.current = s;
    } else if (v.seeking) target.current = s;
    else v.currentTime = s;
  };
  const onSeeked = () => {
    const v = video.current;
    if (v && target.current !== null) { const t = target.current; target.current = null; v.currentTime = t; }
  };

  const level = (n: number) => {
    const v = video.current;
    if (!v) return;
    v.volume = n;
    v.muted = n === 0;
  };
  const mute = () => {
    const v = video.current;
    if (!v) return;
    if (v.muted || v.volume === 0) { if (v.volume === 0) v.volume = 0.8; v.muted = false; }
    else v.muted = true;
  };
  const shown = muted ? 0 : volume;

  // on touch, the first tap on a playing film brings the controls back; the next one pauses
  const wasQuiet = useRef(false);
  const onVideoDown = (e: React.PointerEvent) => { wasQuiet.current = e.pointerType !== "mouse" && quiet; stir(); };
  const onVideoClick = () => { if (!wasQuiet.current) toggle(); wasQuiet.current = false; };

  return (
    <div className="apf">
      <div className="apf__say">
        <h3 className="cs-h3 apf__h">
          The full case, explained here
          <svg className="apf__to" viewBox="0 0 44 16" aria-hidden {...line}><path d="M1 8h41M35 1.5 42 8l-7 6.5" /></svg>
        </h3>
        <ol className="apf__parts">
          {PARTS.map((p) => <li key={p.t}>{p.t}</li>)}
        </ol>
      </div>

      <div
        ref={box}
        className={`apf__film${quiet && playing ? " is-quiet" : ""}${waiting ? " is-waiting" : ""}`}
        onPointerMove={(e) => { if (e.pointerType === "mouse" && playing) stir(); }}
        onFocus={() => { if (playing) stir(); }}
      >
        <video
          ref={video}
          src={SRC}
          poster={POSTER}
          width={1080}
          height={1920}
          preload="none"
          playsInline
          disablePictureInPicture
          data-late
          aria-label="Three minute narrated film of the PhonePe AutoPay case study"
          onPointerDown={onVideoDown}
          onClick={onVideoClick}
          onPlay={() => setPlaying(true)}
          onPause={() => { setPlaying(false); setWaiting(false); }}
          onWaiting={() => setWaiting(true)}
          onPlaying={() => setWaiting(false)}
          onSeeked={onSeeked}
          onVolumeChange={(e) => { setMuted(e.currentTarget.muted); setVolume(e.currentTarget.volume); }}
          onError={() => { setFailed(true); setPlaying(false); setWaiting(false); }}
        />
        {failed && (
          <p className="apf__fail" role="alert">
            The video didn&apos;t load.
            <button type="button" onClick={play}>Try again</button>
          </p>
        )}
        <div className="apf__ctl">
          <div className="apf__btns">
            <button type="button" className="apf__btn apf__btn--play" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
              {playing ? <Svg><path d="M8 5v14M16 5v14" strokeWidth={2.4} /></Svg> : <Svg><path d="M6 4.2 19.5 12 6 19.8Z" /></Svg>}
            </button>
            <button type="button" className="apf__btn" onClick={() => { seek(0); play(); }} aria-label="Play from the start">
              <Svg><path d="M3.5 4v5h5" /><path d="M4 9a8.5 8.5 0 1 1-.4 4.6" /></Svg>
            </button>
            <div className="apf__vol">
              <div className="apf__level">
                <input
                  type="range" min={0} max={1} step={0.02} value={shown}
                  onChange={(e) => level(Number(e.target.value))}
                  aria-label="Volume" style={{ "--p": shown } as CSSProperties}
                />
              </div>
              <button type="button" className="apf__btn" onClick={mute} aria-label={shown === 0 ? "Turn sound on" : "Turn sound off"}>
                <Svg>
                  <path d="M3 9.2v5.6h3.6L11 18.6V5.4L6.6 9.2Z" />
                  {shown === 0 ? <path d="m15.5 9.5 5 5M20.5 9.5l-5 5" /> : <path d={shown > 0.5 ? "M14.8 9.3a4 4 0 0 1 0 5.4M17.6 6.6a7.8 7.8 0 0 1 0 10.8" : "M14.8 9.3a4 4 0 0 1 0 5.4"} />}
                </Svg>
              </button>
            </div>
          </div>
          <input
            ref={bar} className="apf__bar" type="range" min={0} max={1000} step={1} defaultValue={0}
            aria-label="Position in the film"
            onInput={(e) => seek((Number(e.currentTarget.value) / 1000) * length())}
            onPointerDown={() => { const v = video.current; resume.current = !!v && !v.paused; if (resume.current) v!.pause(); }}
            onPointerUp={() => { if (resume.current) { resume.current = false; play(); } }}
            onPointerCancel={() => { if (resume.current) { resume.current = false; play(); } }}
          />
        </div>
      </div>

      <a className="apf__more" href="#ap-depth">
        For the in-depth, detailed breakdown
        <span className="apf__down"><svg viewBox="0 0 16 28" aria-hidden {...line}><path d="M8 1v25M1.5 19.5 8 26l6.5-6.5" /></svg></span>
      </a>
    </div>
  );
}
