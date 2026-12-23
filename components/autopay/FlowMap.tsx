/* The end-to-end flow. Same screens, same links, three arrangements: across on a wide
   column, three columns on a tablet, straight down on a phone, so the type never shrinks
   past reading size. CSS shows one of them by the width of the column it sits in. */

type Pt = [number, number];
type Edge = { p: Pt[]; l?: string; at?: Pt; mid?: boolean; main?: boolean };
type Map = { name: string; w: number; h: number; nw: number; nh: number; pos: Record<string, Pt>; edges: Edge[] };

const NODES: Record<string, { k?: string; t: string; sub?: string; href?: string }> = {
  s7: { k: "Screen 7", t: "Debit receipt", href: "#screen-7" },
  s1: { k: "Screen 1", t: "Approve AutoPay", href: "#screen-1" },
  s2: { k: "Screen 2", t: "AutoPay list", href: "#screen-2" },
  s3: { k: "Screen 3", t: "Stop sheet", href: "#screen-3" },
  s4: { k: "Screen 4", t: "Payments stopped", href: "#screen-4" },
  yt: { t: "Youtube app", sub: "The plan is cancelled there" },
  s5: { k: "Screen 5", t: "Closed account", href: "#screen-5" },
  bank: { t: "Airtel Payments Bank", sub: "Stops it with the reference" },
  s6: { k: "Screen 6", t: "Managed in GPay", href: "#screen-6" },
  gpay: { t: "GPay app", sub: "Paused or cancelled there" },
  s6b: { k: "Screen 6b", t: "Did it work?", href: "#screen-6b" }
};

const wide: Map = {
  name: "wide", w: 1384, h: 472, nw: 200, nh: 72,
  pos: { s7: [592, 0], s1: [0, 136], s2: [296, 136], s3: [592, 136], s4: [888, 136], yt: [1184, 136], s5: [592, 268], bank: [888, 268], s6: [592, 400], gpay: [888, 400], s6b: [1184, 400] },
  edges: [
    { p: [[200, 172], [296, 172]], l: "PIN", at: [248, 162], mid: true, main: true },
    { p: [[496, 172], [592, 172]], l: "tap Youtube", at: [544, 162], mid: true, main: true },
    { p: [[792, 172], [888, 172]], l: "PIN", at: [840, 162], mid: true, main: true },
    { p: [[1088, 172], [1184, 172]], l: "Open Youtube", at: [1136, 162], mid: true, main: true },
    { p: [[692, 72], [692, 136]], l: "See or stop", at: [704, 108], main: true },
    { p: [[396, 208], [396, 304], [592, 304]], l: "Spotify", at: [408, 294] },
    { p: [[396, 304], [396, 436], [592, 436]], l: "AstroTalk", at: [408, 426] },
    { p: [[792, 304], [888, 304]] },
    { p: [[792, 436], [888, 436]] },
    { p: [[1088, 436], [1184, 436]], l: "comes back", at: [1136, 426], mid: true }
  ]
};
const medium: Map = {
  name: "medium", w: 792, h: 556, nw: 200, nh: 72,
  pos: { s7: [592, 0], s1: [0, 121], s2: [296, 121], s3: [592, 121], s4: [592, 242], yt: [592, 363], s5: [296, 242], bank: [296, 363], s6: [0, 242], gpay: [0, 363], s6b: [0, 484] },
  edges: [
    { p: [[200, 157], [296, 157]], l: "PIN", at: [248, 147], mid: true, main: true },
    { p: [[496, 157], [592, 157]], l: "tap Youtube", at: [544, 147], mid: true, main: true },
    { p: [[692, 72], [692, 121]], l: "See or stop", at: [704, 101], main: true },
    { p: [[692, 193], [692, 242]], l: "PIN", at: [704, 222], main: true },
    { p: [[692, 314], [692, 363]], l: "Open Youtube", at: [704, 343], main: true },
    { p: [[396, 193], [396, 242]], l: "Spotify", at: [408, 222] },
    { p: [[340, 193], [340, 217], [100, 217], [100, 242]], l: "AstroTalk", at: [112, 209] },
    { p: [[396, 314], [396, 363]] },
    { p: [[100, 314], [100, 363]] },
    { p: [[100, 435], [100, 484]], l: "comes back", at: [112, 464] }
  ]
};
const narrow: Map = {
  name: "narrow", w: 376, h: 768, nw: 166, nh: 64,
  pos: { s1: [20, 0], s2: [20, 104], s7: [210, 104], s3: [20, 208], s4: [20, 312], yt: [20, 416], s5: [20, 520], bank: [210, 520], s6: [20, 616], gpay: [210, 616], s6b: [210, 704] },
  edges: [
    { p: [[103, 64], [103, 104]], l: "PIN", at: [113, 88], main: true },
    { p: [[103, 168], [103, 208]], l: "tap Youtube", at: [113, 192], main: true },
    { p: [[293, 168], [293, 240], [186, 240]], l: "See or stop", at: [303, 208], main: true },
    { p: [[103, 272], [103, 312]], l: "PIN", at: [113, 296], main: true },
    { p: [[103, 376], [103, 416]], l: "Open Youtube", at: [113, 400], main: true },
    { p: [[20, 136], [4, 136], [4, 552], [20, 552]], l: "Spotify", at: [20, 511] },
    { p: [[4, 552], [4, 648], [20, 648]], l: "AstroTalk", at: [20, 607] },
    { p: [[186, 552], [210, 552]] },
    { p: [[186, 648], [210, 648]] },
    { p: [[293, 680], [293, 704]], l: "comes back", at: [303, 696] }
  ]
};

const ALT =
  "End-to-end flow. Main path: Screen 1 Approve AutoPay, PIN, Screen 2 AutoPay list, tap Youtube, Screen 3 Stop sheet, PIN, Screen 4 Payments stopped, Open Youtube, then the Youtube app where the plan is cancelled. Screen 7 Debit receipt leads to Screen 3 through See or stop. From Screen 2, Spotify leads to Screen 5 Closed account and then Airtel Payments Bank. AstroTalk leads to Screen 6 Managed in GPay, the GPay app, and back to Screen 6b Did it work?";

function End({ p }: { p: Pt[] }) {
  const [x, y] = p[p.length - 1], [px, py] = p[p.length - 2];
  return px === x
    ? <rect x={x - 4} y={y > py ? y - 6 : y} width="8" height="6" />
    : <rect x={x > px ? x - 6 : x} y={y - 4} width="6" height="8" />;
}

function Draw({ m }: { m: Map }) {
  const pad = m.nw > 180 ? 14 : 12, two = m.nh > 68 ? [27, 50] : [25, 45];
  return (
    <svg className={`ap-flow__svg ap-flow__svg--${m.name}`} viewBox={`0 0 ${m.w} ${m.h}`} role="img" aria-label={ALT}>
      {m.edges.map((e, i) => (
        <g key={i} className={e.main ? "ap-flow__edge ap-flow__edge--main" : "ap-flow__edge"}>
          <polyline points={e.p.map((q) => q.join(",")).join(" ")} />
          <End p={e.p} />
          {e.l && e.at && <text className="ap-flow__lbl" x={e.at[0]} y={e.at[1]} textAnchor={e.mid ? "middle" : "start"}>{e.l}</text>}
        </g>
      ))}
      {Object.entries(m.pos).map(([id, [x, y]]) => {
        const n = NODES[id];
        const body = (
          <g className={n.href ? "ap-flow__node" : "ap-flow__node ap-flow__node--out"}>
            <rect x={x} y={y} width={m.nw} height={m.nh} rx="6" />
            <text className={n.k ? "ap-flow__k" : "ap-flow__t"} x={x + pad} y={y + two[0] + (n.k ? 0 : 3)}>{n.k ?? n.t}</text>
            <text className={n.k ? "ap-flow__t" : "ap-flow__sub"} x={x + pad} y={y + two[1] + (n.k ? 0 : 1)}>{n.k ? n.t : n.sub}</text>
          </g>
        );
        return n.href ? <a key={id} href={n.href} aria-label={`${n.k}: ${n.t}`}>{body}</a> : <g key={id}>{body}</g>;
      })}
    </svg>
  );
}

export default function FlowMap() {
  return <><Draw m={wide} /><Draw m={medium} /><Draw m={narrow} /></>;
}
