// The Constraints section on the MakeMyTrip page. Rows read left to right like
// the artifact's decisions board (the limit, an arrow, what keeps it in check),
// with scenes in its navy, coral and blue line drawings. Facts are the boards' own.

import type { ReactNode } from "react";

const NAVY = "#0E365D", PLUM = "#371F30", LATO = "Lato, Helvetica Neue, Arial, sans-serif";

function Scene({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="mt-con__art" role="img" aria-label={label} viewBox="0 0 300 172" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect width="300" height="172" fill="#E9EDF1" />
      {children}
      <path d="M0 156H300" stroke={NAVY} strokeWidth="2.6" />
    </svg>
  );
}

// the key board behind the front desk; the app only has a question
function Desk() {
  return (
    <Scene label="A phone with a question mark. Across from it, a hotel front desk with a board of keys, and one hook empty.">
      <rect x="26" y="26" width="70" height="112" rx="10" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.8" />
      <path d="M53 34H69" stroke={NAVY} strokeWidth="3" />
      <circle cx="61" cy="74" r="17" fill="#6F8296" />
      <path d="M55.500 69.500a5.500 5.500 0 1 1 7.600 5.100c-1.500.7-2.100 1.700-2.100 3.400M61 83v.1" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M45 106H77M50 116H72" stroke="#D4D4D4" strokeWidth="5" />
      <path d="M108 82H138" stroke={NAVY} strokeWidth="2.8" strokeDasharray="1 8" />
      <rect x="156" y="18" width="116" height="72" rx="6" fill="#15457C" stroke={NAVY} strokeWidth="2.8" />
      {[[178, 34], [214, 34], [250, 34], [178, 64], [214, 64], [250, 64]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="2.600" fill="#CFE3F8" />
          {i === 4
            ? <circle cx={x} cy={y + 9} r="9" stroke="#FF684A" strokeWidth="2.4" strokeDasharray="2 5" />
            : <path d={`M${x} ${y + 3}V${y + 8}M${x - 5} ${y + 8}H${x + 5}V${y + 18}H${x - 5}Z`} fill="#FFFFFF" stroke="#CFE3F8" strokeWidth="1.600" />}
        </g>
      ))}
      <path d="M144 118H284V156H144Z" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.8" />
      <path d="M138 112H290V120H138Z" fill="#FF684A" stroke={PLUM} strokeWidth="2.6" />
      <path d="M166 112a10 10 0 0 1 20 0ZM176 102V99" fill="#0088FF" stroke={PLUM} strokeWidth="2.6" />
    </Scene>
  );
}

// night at the hotel, no bars, the report kept on the phone
function Offline() {
  return (
    <Scene label="Night outside a hotel. The phone has no signal, and shows the report saved at 10:01 pm.">
      <rect width="300" height="156" fill="#0E365D" />
      <path d="M262 26a16 16 0 1 0 14 24 13 13 0 0 1-14-24Z" fill="#CFE3F8" />
      <path d="M196 156V84H284V156" fill="#15457C" stroke="#7FB2E6" strokeWidth="2.4" />
      {[[210, 98], [234, 98], [258, 98], [210, 126], [258, 126]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="13" height="16" fill={i === 1 ? "#0E365D" : "#D6F3FF"} />
      ))}
      <path d="M234 156V126H248V156" fill="#0E365D" stroke="#7FB2E6" strokeWidth="2" />
      <rect x="40" y="16" width="118" height="138" rx="13" fill="#FFFFFF" stroke="#7FB2E6" strokeWidth="2.8" />
      <g transform="translate(0 -4)" stroke="#C10007" strokeWidth="3.4"><path d="M84 42a22 22 0 0 1 30 0M90 50a13 13 0 0 1 18 0" stroke="#D4D4D4" /><circle cx="99" cy="58" r="1.600" fill="#D4D4D4" stroke="#D4D4D4" /><path d="M84 32L114 62" /></g>
      <g transform="translate(0 -5)"><rect x="51" y="74" width="96" height="70" rx="8" fill="#EDFAFF" />
      <circle cx="69" cy="92" r="9" fill="#0088FF" /><path d="M64.800 92.200l3 3 5.600-6" stroke="#FFFFFF" strokeWidth="2.600" />
      <g fontFamily={LATO} fill="#0A0A0A"><text x="84" y="97" fontSize="14" fontWeight="900">Saved</text><text x="62" y="119" fontSize="13" fontWeight="700">10:01 pm</text></g>
      <path d="M62 131H124" stroke="#CFE3F8" strokeWidth="5" /></g>
    </Scene>
  );
}

// what a rescue can cost: notes up to a line, the refund always beside it
function Cap() {
  return (
    <Scene label="Banknotes stacked up to a dashed line marked spending cap. Beside them, a receipt for the full refund.">
      {[138, 120, 102, 84].map((y, i) => (
        <g key={y} transform={`translate(${i % 2 ? 42 : 36} 0)`}>
          <rect y={y} width="104" height="18" rx="3" fill="#0088FF" stroke={PLUM} strokeWidth="2.6" />
          <circle cx="52" cy={y + 9} r="4.500" fill="#D6F3FF" stroke={PLUM} strokeWidth="2" />
        </g>
      ))}
      <path d="M22 66H160" stroke="#C10007" strokeWidth="3" strokeDasharray="7 7" />
      <text x="22" y="54" fill="#C10007" fontFamily={LATO} fontSize="14" fontWeight="900">Spending cap</text>
      <path d="M190 30H272V144l-10-7-10 7-11-7-10 7-10-7-10 7-11-7-10 7Z" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.8" />
      <g fontFamily={LATO} textAnchor="middle" fill="#0A0A0A"><text x="231" y="58" fontSize="14" fontWeight="700">Full refund</text><text x="231" y="86" fontSize="20" fontWeight="900">₹3,200</text></g>
      <path d="M206 104H256M206 116H240" stroke="#D4D4D4" strokeWidth="5" />
    </Scene>
  );
}

const items = [
  {
    art: <Desk />, who: "The hotel", t: "Only the hotel knows if the room is there",
    d: "The app can only repeat what the hotel last told it.",
    did: "Every status says who reported it and when. Riya phones a hotel before she offers its room.",
    to: "s-concept", l: "The concept"
  },
  {
    art: <Offline />, who: "The signal", t: "The guest may have no internet at the desk",
    d: "That’s when they need help most. Abroad, they may have no data at all.",
    did: "The phone saves the report first, with the time it happened. It sends itself once the phone is back online.",
    to: "s-screens", l: "Final screens"
  },
  {
    art: <Cap />, who: "The money", t: "Paying for every rescue loses money",
    d: "My model loses ₹671 on each failed check-in. It breaks even only if hotels pay about 21% of the extra room cost.",
    did: "The honest status ships first. The rescue follows with a spending cap, and the full refund is always in view.",
    to: "s-decisions", l: "Decisions"
  }
];

const Arrow = () => (
  <svg className="mt-con__arrow" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke={NAVY} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
);

export default function Constraints() {
  return (
    <div className="mt-con">
      <h2 className="mt-con__h">What a better screen can’t fix</h2>
      <p className="mt-con__s">So the design works around it. Every rupee here is my assumption, not company data.</p>
      <div className="mt-con__cols" aria-hidden="true"><span>The limit</span><span>What the design does</span></div>
      <ul className="mt-con__list">
        {items.map((c) => (
          <li key={c.t}>
            {c.art}
            <div className="mt-con__limit">
              <p className="mt-con__who">{c.who}</p>
              <h3 className="mt-con__t">{c.t}</h3>
              <p className="mt-con__d">{c.d}</p>
            </div>
            <Arrow />
            <div className="mt-con__did">
              <p>{c.did}</p>
              <a href={`#${c.to}`}>{c.l}</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
