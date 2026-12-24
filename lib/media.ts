export const CASE_HEROES: Record<string, string> = {
  "/work/wanderly": "/case/wanderly/cover.gif",
  "/work/credcare": "/case/credcare/cover.gif",
  "/work/upi-failure-recovery": "/case/upi/cover.gif",
  "/work/cars24": "/me/thumbnail_cars24.webp",
  "/work/refund-clarity": "/me/thumbnail_irctc.png",
  "/work/cartographer": "/me/thumbnail_cartographer.webp",
  "/work/autopay": "/me/thumbnail_autopay.webp",
  "/work/uber-auto": "/me/card_uber.webp",
  "/work/makemytrip": "/me/card_mmt.webp",
  "/work/zomato": "/me/card_zomato.webp"
};

const warmed = new Set<string>();

// Pull a file into the HTTP cache so the next page paints it from disk.
export function warm(src: string | undefined, priority: "high" | "low" = "low") {
  if (!src || warmed.has(src) || typeof window === "undefined") return;
  warmed.add(src);
  const img = new Image();
  img.decoding = "async";
  (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = priority;
  img.src = src;
}
