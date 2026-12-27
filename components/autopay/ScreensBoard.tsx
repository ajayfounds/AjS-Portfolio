"use client";

import { useCallback, useEffect, useRef } from "react";
import BoardFrame from "@/components/BoardFrame";
import { boardUrl } from "@/lib/boards";

const SRC = "/case/autopay/flow-board.html";
const IDS = ["1", "2", "3", "4", "5", "6", "6b", "7"];
type BoardWindow = Window & { boardGo?: (id: string) => boolean };

/* The eight screens on one board. Links elsewhere on the page (#screen-3) scroll here
   and open that screen on the board. */
export default function ScreensBoard() {
  const board = useRef<BoardWindow | null>(null);
  const want = useRef("");

  const open = useCallback((hash: string) => {
    const id = hash.match(/^#screen-(\w+)$/)?.[1];
    if (id) want.current = board.current?.boardGo?.(id) ? "" : id;
  }, []);
  const ready = useCallback((win: Window) => {
    board.current = win;
    if (want.current) open(`#screen-${want.current}`);
  }, [open]);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#screen-"]');
      if (a) open(a.getAttribute("href")!);
    };
    document.addEventListener("click", click);
    open(window.location.hash);
    return () => document.removeEventListener("click", click);
  }, [open]);

  return (
    <>
      <div className="ap-board">
        {IDS.map((id) => <span key={id} id={`screen-${id}`} className="ap-board__at" />)}
        <BoardFrame src={SRC} title="PhonePe AutoPay flow, eight screens with notes" onReady={ready} />
      </div>
      <p className="cs-note ap-board__note">
        Drag or swipe to look around, and tap a screen to go to it. To zoom, pinch, Ctrl + scroll or use the + and − buttons.{" "}
        <a href={boardUrl(SRC)} target="_blank" rel="noopener">Open the board on its own page</a>.
      </p>
    </>
  );
}
