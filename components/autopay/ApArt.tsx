import type { ReactNode } from "react";

/* Small line drawings for the AutoPay case study. Drawn on a 160 x 100 board, one stroke,
   and tints that carry meaning: green is confirmed, amber is unknown, red is a loss. */

const INK = "#32404f";
const T = { blue: "#dfe6f4", amber: "#f3e2c0", red: "#f3d8d2", green: "#d6e9dc", paper: "#ffffff" };

const Txt = ({ x, y, s = 11, children }: { x: number; y: number; s?: number; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fontWeight={500} textAnchor="middle" fill={INK} stroke="none">{children}</text>
);
const Bank = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 16 22 2l22 14z" fill={T.blue} />
    <path d="M7 21v18M17 21v18M27 21v18M37 21v18" />
    <path d="M1 44h42" />
  </g>
);
const Phone = ({ x, y = 12, w = 42, h = 76, children, off }: { x: number; y?: number; w?: number; h?: number; children?: ReactNode; off?: boolean }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="7" fill={off ? "none" : T.paper} strokeDasharray={off ? "4 3" : undefined} />
    <path d={`M${x + w / 2 - 5} ${y + 6}h10`} />
    {children}
  </g>
);
const Calendar = ({ x, y, w = 48, h = 48, fill = T.paper }: { x: number; y: number; w?: number; h?: number; fill?: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="5" fill={fill} />
    <path d={`M${x} ${y + 13}h${w}M${x + 12} ${y - 4}v8M${x + w - 12} ${y - 4}v8`} />
  </g>
);
const Check = ({ x, y, r = 11 }: { x: number; y: number; r?: number }) => (
  <g><circle cx={x} cy={y} r={r} fill={T.green} /><path d={`m${x - r * 0.42} ${y + r * 0.04} ${r * 0.32} ${r * 0.34} ${r * 0.56} -${r * 0.7}`} /></g>
);

const ART = {
  who: (
    <>
      <rect x="10" y="26" width="42" height="50" rx="6" fill={T.amber} />
      <path d="m26 41 12 8-12 8z" fill={T.paper} />
      <rect x="59" y="18" width="42" height="50" rx="6" fill={T.blue} />
      <path d="M70 41a10 10 0 0 1 18-4M90 45a10 10 0 0 1-18 4M88 31v6h-6M72 55v-6h6" />
      <rect x="108" y="26" width="42" height="50" rx="6" fill={T.green} />
      <rect x="120" y="48" width="18" height="14" rx="2.5" fill={T.paper} />
      <path d="M124 48v-4a5 5 0 0 1 10 0v4" />
      <path d="M22 88h18M71 80h18M120 88h18" />
    </>
  ),
  job: (
    <>
      <path d="M26 12h50v74l-6.25-5-6.25 5-6.25-5-6.25 5-6.25-5-6.25 5-6.25-5-6.25 5z" fill={T.paper} />
      <Txt x={51} y={36} s={14}>₹699</Txt>
      <path d="M35 48h32M35 58h20" />
      <path d="M84 50h14" strokeDasharray="3 4" />
      <path d="M113 28h18l13 13v18l-13 13h-18l-13-13V41z" fill={T.red} />
      <rect x="114" y="42" width="16" height="16" rx="2" fill={T.paper} />
    </>
  ),
  question: (
    <>
      <Phone x={18} w={50} h={78} y={11}>
        <Txt x={43} y={39} s={13}>₹699</Txt>
        <path d="M30 48h26" />
        {[31, 39, 47, 55].map((c) => <circle key={c} cx={c} cy="70" r="2.4" fill={INK} stroke="none" />)}
      </Phone>
      <rect x="84" y="18" width="62" height="28" rx="6" fill={T.paper} />
      <Check x={99} y={32} r={8} />
      <path d="M114 32h22" />
      <rect x="84" y="54" width="62" height="28" rx="6" fill={T.paper} />
      <circle cx="99" cy="68" r="8" fill={T.amber} />
      <Txt x={99} y={72}>?</Txt>
      <path d="M114 68h22" strokeDasharray="3 4" />
    </>
  ),
  why: (
    <>
      <Calendar x={12} y={32} fill={T.paper} />
      <Txt x={36} y={67} s={14}>₹2</Txt>
      <Calendar x={100} y={32} fill={T.red} />
      <Txt x={124} y={67} s={14}>₹699</Txt>
      <path d="M52 24c12-14 42-14 54-2M106 14v8h-8" />
      <path d="M70 58h20" strokeDasharray="3 4" />
    </>
  ),
  link: (
    <>
      <Bank x={12} y={27} />
      <path d="M64 50h28" strokeDasharray="3 4" />
      <path d="m90 45 6 5-6 5" />
      <Phone x={106}>
        <path d="M114 32h26" />
        <rect x="112" y="42" width="30" height="16" rx="3" fill={T.blue} />
        <path d="M114 68h26" />
      </Phone>
    </>
  ),
  apps: (
    <>
      <rect x="14" y="10" width="20" height="20" rx="5" fill={T.blue} />
      <rect x="14" y="40" width="20" height="20" rx="5" fill={T.amber} />
      <rect x="14" y="70" width="20" height="20" rx="5" fill={T.green} />
      <path d="M40 20c26 0 24 30 48 30M40 50h48M40 80c26 0 24-30 48-30" strokeDasharray="3 4" />
      <Phone x={98} w={46}>
        <rect x="104" y="28" width="34" height="12" rx="3" fill={T.blue} />
        <rect x="104" y="46" width="34" height="12" rx="3" fill={T.amber} />
        <rect x="104" y="64" width="34" height="12" rx="3" fill={T.green} />
      </Phone>
    </>
  ),
  confirm: (
    <>
      <Bank x={12} y={27} />
      <path d="M64 50h42" strokeDasharray="3 4" />
      <circle cx="85" cy="50" r="13" fill={T.paper} />
      <path d="M85 42v8l5 4M81 32h8" />
      <Check x={130} y={50} r={17} />
    </>
  ),
  schedule: (
    <>
      <Calendar x={30} y={18} w={66} h={62} />
      {[44, 57, 70, 83].map((c) => <circle key={c} cx={c} cy="43" r="1.8" fill={INK} stroke="none" />)}
      {[44, 57].map((c) => <circle key={c} cx={c} cy="56" r="1.8" fill={INK} stroke="none" />)}
      <rect x="65" y="50" width="13" height="13" rx="3" fill={T.red} />
      <circle cx="110" cy="66" r="19" fill={T.amber} />
      <path d="M110 55v11l8 5" />
    </>
  ),
  hurry: (
    <>
      <rect x="16" y="62" width="20" height="24" rx="3" fill={T.green} />
      <rect x="42" y="46" width="20" height="40" rx="3" fill={T.green} />
      <rect x="68" y="28" width="20" height="58" rx="3" fill={T.green} />
      <path d="M14 46 36 32l14-10 22-10" strokeDasharray="3 4" />
      <rect x="104" y="46" width="42" height="34" rx="6" fill={T.paper} />
      <path d="M113 46v-9a12 12 0 0 1 24 0v9M125 59v8" />
    </>
  ),
  merchants: (
    <>
      <path d="M18 42v44h54V42" fill={T.paper} />
      <path d="M12 24h66l4 14a9 9 0 0 1-18.5 2 9 9 0 0 1-18.5 0 9 9 0 0 1-18.5 0A9 9 0 0 1 8 38z" fill={T.blue} />
      <rect x="38" y="60" width="16" height="26" rx="2" fill={T.amber} />
      <path d="M96 24l14 14 10-6 26 36M146 56v12h-12" stroke="#a33a2c" />
      <path d="M96 86h50" />
    </>
  ),
  fails: (
    <>
      <Calendar x={18} y={24} w={58} h={56} />
      <rect x="40" y="48" width="14" height="14" rx="3" strokeDasharray="3 3" />
      <path d="M82 54h14M92 49l5 5-5 5" />
      <circle cx="122" cy="54" r="19" fill={T.red} />
      <Txt x={122} y={60} s={17}>₹</Txt>
      <circle cx="138" cy="34" r="9" fill={T.paper} />
      <path d="M138 30v4.5M138 38v.2" />
    </>
  ),
  moves: (
    <>
      <Phone x={18} off />
      <Phone x={100}>
        <rect x="106" y="42" width="30" height="18" rx="3" fill={T.blue} />
        <path d="M108 32h22M108 70h16" />
      </Phone>
      <rect x="24" y="42" width="30" height="18" rx="3" strokeDasharray="3 3" />
      <path d="M66 51h24M85 45l6 6-6 6" />
    </>
  ),
  /* constraints */
  made: (
    <>
      <Phone x={18}>
        <rect x="24" y="30" width="30" height="18" rx="3" fill={T.green} />
        <path d="M32 39h14M26 60h26M26 70h16" />
      </Phone>
      <path d="M68 50h26" strokeDasharray="3 4" />
      <Phone x={102} off>
        <rect x="112" y="48" width="22" height="17" rx="3" fill={T.red} />
        <path d="M117 48v-5a6 6 0 0 1 12 0v5" />
      </Phone>
    </>
  ),
  split: (
    <>
      <rect x="14" y="22" width="56" height="56" rx="7" fill={T.paper} />
      <Check x={42} y={42} r={11} />
      <path d="M26 65h32" />
      <path d="M80 18v64" strokeDasharray="3 4" />
      <rect x="90" y="22" width="56" height="56" rx="7" fill="none" strokeDasharray="4 3" />
      <circle cx="118" cy="42" r="11" fill={T.amber} />
      <Txt x={118} y={46.5} s={13}>?</Txt>
      <path d="M102 65h32" strokeDasharray="3 4" />
    </>
  ),
  once: (
    <>
      <Phone x={16}>
        <rect x="21" y="40" width="32" height="16" rx="3" fill={T.blue} />
        {[27, 33.6, 40.2, 46.8].map((c) => <circle key={c} cx={c} cy="48" r="1.9" fill={INK} stroke="none" />)}
      </Phone>
      <path d="M66 50h14M75 45l5 5-5 5" />
      {[98, 119, 140].map((c) => <g key={c}><circle cx={c} cy="50" r="11.5" fill={T.red} /><Txt x={c} y={54.5} s={12}>₹</Txt></g>)}
    </>
  ),
  nopin: (
    <>
      <Bank x={14} y={27} />
      <path d="M12 82 62 22" stroke="#a33a2c" />
      <path d="M68 50h14" strokeDasharray="3 4" />
      <rect x="90" y="36" width="56" height="28" rx="6" fill="none" strokeDasharray="4 3" />
      {[102, 112.7, 123.3, 134].map((c) => <circle key={c} cx={c} cy="50" r="3" fill={T.paper} />)}
    </>
  ),
  nodata: (
    <>
      <path d="M18 14v70h72" />
      <rect x="28" y="58" width="13" height="26" rx="2" strokeDasharray="3 3" />
      <rect x="48" y="44" width="13" height="40" rx="2" strokeDasharray="3 3" />
      <rect x="68" y="28" width="13" height="56" rx="2" strokeDasharray="3 3" />
      <circle cx="122" cy="50" r="18" fill={T.amber} />
      <Txt x={122} y={56.5} s={19}>?</Txt>
    </>
  ),
  public: (
    <>
      <circle cx="38" cy="36" r="12" fill={T.blue} />
      <path d="M16 82c0-15 9-24 22-24s22 9 22 24z" fill={T.blue} />
      <rect x="80" y="26" width="42" height="54" rx="5" fill={T.paper} />
      <rect x="92" y="16" width="42" height="54" rx="5" fill={T.paper} />
      <path d="M101 30h24M101 41h24M101 52h15" />
    </>
  )
} satisfies Record<string, ReactNode>;

export type ArtKey = keyof typeof ART;

/* where each drawing starts, so they all sit flush with the text under them */
const LEFT: Record<ArtKey, number> = { who: 10, job: 26, question: 18, why: 12, link: 11, apps: 14, confirm: 11, schedule: 30, hurry: 14, merchants: 8, fails: 18, moves: 18, made: 18, split: 14, once: 16, nopin: 13, nodata: 18, public: 16 };

export default function ApArt({ k }: { k: ArtKey }) {
  return (
    <svg className="ap-art" viewBox={`${LEFT[k] - 1} 8 141 84`} fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ART[k]}</svg>
  );
}
