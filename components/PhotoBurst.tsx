"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { FunPhoto } from "@/lib/data";

// Where each photo lands when the stack opens, in units of the main card's
// width (x, y), plus a depth (z, px) and a tilt (deg). Cards sit at different
// depths on purpose: when the group turns in 3D the layers separate.
const SPOTS = [
  { x: -1.02, y: -0.44, z: 90, r: -7 },
  { x: 1.0, y: -0.48, z: 140, r: 6 },
  { x: 1.04, y: 0.44, z: 60, r: 5 },
  { x: -1.08, y: 0.5, z: 110, r: -4 },
  { x: 0.34, y: -0.6, z: -70, r: 3 }
];

const spring = { type: "spring" as const, stiffness: 210, damping: 22, mass: 0.9 };

export default function PhotoBurst({ photos }: { photos: FunPhoto[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [unit, setUnit] = useState(300);
  const [spread, setSpread] = useState(1);
  const [still, setStill] = useState(false);

  const main = photos.find((p) => p.main) ?? photos[0];
  const rest = photos.filter((p) => p !== main);

  // pointer → a gentle 3D turn of the whole group
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotY = useSpring(useTransform(px, [-1, 1], [-26, 26]), { stiffness: 120, damping: 18 });
  const rotX = useSpring(useTransform(py, [-1, 1], [9, -9]), { stiffness: 120, damping: 18 });

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const u = stage.querySelector<HTMLElement>(".pburst__card--main")?.offsetWidth ?? 300;
      setUnit(u);
      // on narrow screens pull the side cards in so nothing leaves the stage
      setSpread(Math.min(1, Math.max(0.55, (stage.offsetWidth / 2 - u * 0.3) / u)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);

    // touch screens have no hover: open the stack once it is well in view
    const coarse = window.matchMedia("(hover: none)").matches;
    let io: IntersectionObserver | undefined;
    if (coarse) {
      io = new IntersectionObserver(([e]) => setOpen(e.intersectionRatio > 0.55), { threshold: [0, 0.55, 1] });
      io.observe(stage);
    }
    return () => { ro.disconnect(); io?.disconnect(); };
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (still || e.pointerType !== "mouse") return;
    const r = stageRef.current!.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onLeave = () => { setOpen(false); px.set(0); py.set(0); };

  const t = still ? { duration: 0 } : spring;

  return (
    <div
      ref={stageRef}
      className={`pburst${open ? " is-open" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerUp={(e) => e.pointerType !== "mouse" && setOpen((o) => !o)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      tabIndex={0}
      role="group"
      aria-label="Photos of me. Hover or focus to spread them out."
    >
      <motion.div className="pburst__group" style={{ rotateY: rotY, rotateX: rotX }}>
        {rest.map((p, i) => {
          const s = SPOTS[i % SPOTS.length];
          return (
            <motion.figure
              key={p.src}
              className="pburst__card"
              style={{ aspectRatio: `${p.w} / ${p.h}`, zIndex: s.z > 0 ? 2 : 0 }}
              initial={false}
              animate={
                open
                  ? { x: s.x * unit * spread, y: s.y * unit, z: s.z, rotate: s.r, scale: 1, opacity: 1 }
                  : { x: s.x * unit * 0.06, y: s.y * unit * 0.06, z: -40 - i * 12, rotate: s.r * 0.4, scale: 0.86, opacity: 0.9 }
              }
              transition={{ ...t, delay: open && !still ? i * 0.035 : 0 }}
            >
              <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" draggable={false} />
            </motion.figure>
          );
        })}
        <motion.figure
          className="pburst__card pburst__card--main"
          style={{ aspectRatio: `${main.w} / ${main.h}` }}
          animate={{ scale: open ? 1.02 : 1, z: 20 }}
          transition={t}
        >
          <img src={main.src} alt={main.alt} width={main.w} height={main.h} loading="lazy" decoding="async" draggable={false} />
        </motion.figure>
      </motion.div>
    </div>
  );
}
