"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { boardUrl } from "@/lib/boards";

const TRIES = 4;
const drawn = (f: HTMLIFrameElement) => {
  try { return !!f.contentDocument?.getElementById("board")?.style.transform; } catch { return false; }
};
// where the frame is: not started, on its way, finished, or showing the browser's own error (which can't be read)
const stage = (f: HTMLIFrameElement): "blank" | "loading" | "done" | "error" => {
  try {
    const d = f.contentDocument;
    if (!d) return "error";
    if (d.URL === "about:blank") return "blank";
    return d.readyState === "complete" ? "done" : "loading";
  } catch { return "error"; }
};

/* A screen board (public/case/<name>.html) in its own frame. It starts loading as soon as
   the page is up, not when the reader reaches it; says it is loading while it isn't there;
   and if the connection drops it, asks again instead of leaving an error page in the case study. */
export default function BoardFrame({ src, title, onReady }: { src: string; title: string; onReady?: (win: Window) => void }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const ready = useRef(onReady);
  ready.current = onReady;
  const [turn, setTurn] = useState(0);
  const [state, setState] = useState<"wait" | "ready" | "failed">("wait");
  const [eager, setEager] = useState(false);

  useEffect(() => {
    let idle = 0;
    const go = () => { idle = window.setTimeout(() => setEager(true), 200); };
    if ((window as Window & { __ldDone?: boolean }).__ldDone) go();
    else window.addEventListener("ld:lift", go, { once: true });
    return () => { window.clearTimeout(idle); window.removeEventListener("ld:lift", go); };
  }, []);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    let next = 0, late = 0, over = false;
    const again = () => {
      if (over || drawn(el)) return;
      over = true;
      if ((turn + 1) % TRIES === 0) setState("failed");
      else next = window.setTimeout(() => setTurn((n) => n + 1), 500 * 2 ** (turn % TRIES));
    };
    const loaded = () => {
      if (drawn(el)) {
        over = true;
        window.clearTimeout(late);
        setState("ready");
        ready.current?.(el.contentWindow!);
      } else if (stage(el) !== "blank") again();
    };
    el.addEventListener("load", loaded);
    const at = stage(el);
    if (drawn(el)) loaded(); // it finished before this ran
    else if (at === "error" || at === "done") again(); // or failed before this ran
    else if (eager || turn) {
      // some browsers say nothing when a frame fails: give up on one that hasn't started
      // in 10s, but leave a slow one that is on its way alone
      const check = () => { if (stage(el) === "loading") late = window.setTimeout(check, 5000); else again(); };
      late = window.setTimeout(check, 10000);
    }
    return () => { el.removeEventListener("load", loaded); window.clearTimeout(next); window.clearTimeout(late); };
  }, [turn, eager]);

  const retry = useCallback(() => { setState("wait"); setTurn((n) => n + 1); }, []);
  const url = boardUrl(src);

  return (
    <>
      <iframe
        key={turn}
        ref={frame}
        src={turn ? `${url}&try=${turn}` : url}
        title={title}
        loading={eager || turn ? "eager" : "lazy"}
        data-board={state}
        allow="fullscreen"
        allowFullScreen
      />
      {state !== "ready" && (
        <div className={`board-wait${state === "failed" ? " is-failed" : ""}`} role="status">
          {state === "wait" ? <p>Loading the screens</p> : (
            <>
              <p>The screens didn’t load. The connection may have dropped.</p>
              <button type="button" onClick={retry}>Try again</button>
            </>
          )}
        </div>
      )}
    </>
  );
}
