"use client";

/**
 * The hero's toy box: six glossy shapes in the playground colours floating in
 * 3D. They lean toward the pointer, drift as the page scrolls, and a click
 * makes the one you hit hop and spin; a click on empty space blooms (PlayRoom). Rendering pauses while the hero is off
 * screen, and under reduced motion the scene holds still.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";

type Toy = { kind: "knot" | "torus" | "capsule" | "ico" | "cone" | "sphere" | "box"; color: string; pos: [number, number, number]; size: number; speed: number };

const TOYS: Toy[] = [
  { kind: "knot", color: "#0a5cff", pos: [-1.9, 1.15, 0], size: 0.52, speed: 0.6 },
  { kind: "torus", color: "#ffd21e", pos: [1.7, 1.45, -0.6], size: 0.62, speed: 0.8 },
  { kind: "capsule", color: "#b9472f", pos: [0.15, 0.35, 0.6], size: 0.5, speed: 0.7 },
  { kind: "ico", color: "#2f6b45", pos: [-1.45, -1.25, 0.2], size: 0.6, speed: 0.5 },
  { kind: "cone", color: "#cb7836", pos: [1.95, -1.1, 0.1], size: 0.6, speed: 0.9 },
  { kind: "sphere", color: "#2b2577", pos: [-0.2, -2.05, -0.8], size: 0.42, speed: 0.65 },
  { kind: "box", color: "#f2b6c6", pos: [0.6, 2.3, -1.2], size: 0.5, speed: 0.75 }
];

function geometry(kind: Toy["kind"]) {
  switch (kind) {
    case "knot": return new THREE.TorusKnotGeometry(0.62, 0.22, 160, 24);
    case "torus": return new THREE.TorusGeometry(0.7, 0.28, 32, 80);
    case "capsule": return new THREE.CapsuleGeometry(0.45, 0.9, 12, 32);
    case "ico": return new THREE.IcosahedronGeometry(0.85, 0);
    case "cone": return new THREE.ConeGeometry(0.72, 1.3, 48);
    case "sphere": return new THREE.SphereGeometry(0.85, 48, 32);
    case "box": return new THREE.BoxGeometry(1.1, 1.1, 1.1, 2, 2, 2);
  }
}

const pointer = { x: 0, y: 0 };

function ToyMesh({ toy, i, still }: { toy: Toy; i: number; still: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => geometry(toy.kind), [toy.kind]);
  const hop = useRef(0);   // 0..1, a click's hop and spin
  const spin = useRef(0);
  const [hover, setHover] = useState(false);

  useFrame((state, dt) => {
    const m = ref.current;
    if (!m) return;
    const t = state.clock.elapsedTime;
    if (hop.current > 0) hop.current = Math.max(0, hop.current - dt * 1.4);
    const h = Math.sin(hop.current * Math.PI) * 0.9;
    const scroll = Math.min(1, window.scrollY / window.innerHeight);
    const float = still ? 0 : Math.sin(t * toy.speed + i) * 0.14;
    m.position.set(
      toy.pos[0] + pointer.x * 0.18 * (1 + toy.pos[2] * 0.4),
      toy.pos[1] + float + h - scroll * (1.2 + i * 0.25),
      toy.pos[2]
    );
    const s = toy.size * (hover ? 1.08 : 1) * (1 + Math.sin(hop.current * Math.PI) * 0.12);
    m.scale.setScalar(THREE.MathUtils.lerp(m.scale.x, s, 0.15));
    if (!still) {
      m.rotation.x += dt * 0.25 * toy.speed + pointer.y * dt * 0.4;
      m.rotation.y += dt * 0.35 * toy.speed + pointer.x * dt * 0.4 + spin.current * dt * 9;
    }
    spin.current = Math.max(0, spin.current - dt * 1.2);
  });

  const boop = (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); hop.current = 1; spin.current = 1; };

  return (
    <mesh
      ref={ref} geometry={geo} castShadow
      onClick={boop}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { setHover(false); document.body.style.cursor = ""; }}
    >
      <meshPhysicalMaterial color={toy.color} roughness={0.28} metalness={0.05} clearcoat={1} clearcoatRoughness={0.18} sheen={0.4} />
    </mesh>
  );
}

export default function Toys3D({ onMiss }: { onMiss?: (x: number, y: number) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const move = (e: PointerEvent) => { pointer.x = (e.clientX / window.innerWidth) * 2 - 1; pointer.y = (e.clientY / window.innerHeight) * 2 - 1; };
    window.addEventListener("pointermove", move, { passive: true });
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting), { rootMargin: "100px" });
    if (wrap.current) io.observe(wrap.current);
    return () => { window.removeEventListener("pointermove", move); io.disconnect(); };
  }, []);

  return (
    <div ref={wrap} className="pg-toys" aria-hidden="true">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 2]} camera={{ position: [0, 0, 7], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onPointerMissed={(e) => onMiss?.(e.clientX, e.clientY)}
      >
        <ambientLight intensity={0.55} />
        <hemisphereLight args={["#fff7ea", "#c9d3e6", 0.7]} />
        <directionalLight position={[3, 5, 4]} intensity={1.6} />
        <directionalLight position={[-4, -2, 2]} intensity={0.45} color="#ffd9b8" />
        {TOYS.map((t, i) => <ToyMesh key={t.kind} toy={t} i={i} still={still} />)}
      </Canvas>
    </div>
  );
}
