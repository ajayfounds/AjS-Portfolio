"use client";

import { useEffect, useRef } from "react";

const SRC = "/case/autopay/flow-board.html";
const IDS = ["1", "2", "3", "4", "5", "6", "6b", "7"];
type BoardWindow = Window & { boardGo?: (id: string) => boolean };

/* The eight screens on one board. Links elsewhere on the page (#screen-3) scroll here
   and open that screen on the board. */
export default function ScreensBoard() {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    let want = "";
    const open = (hash: string) => {
      const id = hash.match(/^#screen-(\w+)$/)?.[1];
      if (!id) return;
      want = (frame.current?.contentWindow as BoardWindow | null)?.boardGo?.(id) ? "" : id;
    };
    const loaded = () => { if (want) open(`#screen-${want}`); };
    const click = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#screen-"]');
      if (a) open(a.getAttribute("href")!);
    };
    const el = frame.current;
    el?.addEventListener("load", loaded);
    document.addEventListener("click", click);
    open(window.location.hash);
    return () => { el?.removeEventListener("load", loaded); document.removeEventListener("click", click); };
  }, []);

  return (
    <>
      <div className="ap-board">
        {IDS.map((id) => <span key={id} id={`screen-${id}`} className="ap-board__at" />)}
        <iframe ref={frame} src={SRC} title="PhonePe AutoPay flow, eight screens with notes" loading="lazy" allow="fullscreen" allowFullScreen />
      </div>
      <p className="cs-note ap-board__note">
        Drag to look around, tap a screen to go to it, and tap again to read it closer.{" "}
        <a href={SRC} target="_blank" rel="noopener">Open the board on its own page</a>.
      </p>
    </>
  );
}
