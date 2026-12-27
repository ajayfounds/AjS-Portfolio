// The Constraints section on the Uber Auto page. It is laid out like the
// artifact's decision slides: a grey tile with a piece of the interface, the
// limit, then a hairline and what came of it. Facts are the slides' own.

const FARE_REVIEWS = 35, NAME_AN_AUTO = 3;

function Held() {
  return (
    <div className="ub-con__pair" role="img" aria-label="Uber holds 0 rupees at any point. Ravi gets 182 rupees, by cash or UPI.">
      <div className="ub-con__card">
        <p>With Uber</p><p className="ub-con__n">₹0</p><p>At any point</p>
      </div>
      <div className="ub-con__card ub-con__card--ink">
        <p>With Ravi</p><p className="ub-con__n">₹182</p><p>Cash or UPI</p>
      </div>
    </div>
  );
}

function Route() {
  return (
    <svg className="ub-con__map" viewBox="0 0 320 196" role="img" aria-label="A map. The planned route costs 164 rupees. The longer way the auto took adds 18 rupees." fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 52H320M0 124H320M84 0V196M178 0V196M262 0V196" stroke="#FFFFFF" strokeWidth="12" />
      <path d="M36 160V124H262V84" stroke="#A6A6A6" strokeWidth="4" strokeDasharray="1 9" />
      <path d="M36 160V124H84V52H262V72" stroke="#276EF1" strokeWidth="6" />
      <circle cx="36" cy="160" r="9" fill="#000000" /><circle cx="36" cy="160" r="3" fill="#FFFFFF" />
      <rect x="253" y="70" width="18" height="18" fill="#000000" /><rect x="259" y="76" width="6" height="6" fill="#FFFFFF" />
      <g fontFamily="Figtree, system-ui, sans-serif" fontWeight="600" fontSize="14">
        <rect x="100" y="36" width="142" height="32" rx="16" fill="#175BCC" /><text x="171" y="57" fill="#FFFFFF" textAnchor="middle">Longer way + ₹18</text>
        <rect x="104" y="108" width="112" height="32" rx="16" fill="#FFFFFF" /><text x="160" y="129" fill="#000000" textAnchor="middle">Booked ₹164</text>
      </g>
    </svg>
  );
}

function Reviews() {
  return (
    <div className="ub-con__rev" role="img" aria-label="35 fare reviews. 3 mention an auto and 32 don't.">
      <div className="ub-con__sq">
        {Array.from({ length: FARE_REVIEWS }, (_, i) => <i key={i} className={i < NAME_AN_AUTO ? "on" : undefined} />)}
      </div>
      <ul className="ub-con__key">
        <li><i className="on" /><b>{NAME_AN_AUTO}</b> mention an auto</li>
        <li><i /><b>{FARE_REVIEWS - NAME_AN_AUTO}</b> don’t</li>
      </ul>
    </div>
  );
}

const items = [
  {
    art: <Held />, who: "Uber’s Auto policy", t: "Uber never holds the fare",
    d: "Riders pay the driver directly. The policy I studied gives no Uber refund when they disagree about an Auto fare.",
    did: "made the bill clear enough to settle at the curb. Fare help records a question and never promises money back.",
    to: "s-decisions", l: "Decision 5"
  },
  {
    art: <Route />, who: "The road", t: "A fare can move mid-trip",
    d: "A longer route, a new stop or a toll can change it. Locking the fare is a call for policy and operations.",
    did: "gave every change a reason, an amount and a time. If the app can’t support the reason, the booked fare stays.",
    to: "s-decisions", l: "Decision 2"
  },
  {
    art: <Reviews />, who: "The evidence", t: "Few reviews name the vehicle",
    d: "Only 3 of the 35 fare reviews mention an auto. I did no interviews or field rides, and didn’t use the live app.",
    did: "called the numbers signals, not rates, and planned a pilot that tries to prove the idea wrong.",
    to: "s-impact", l: "Proposed pilot"
  }
];

export default function Constraints() {
  return (
    <div className="ub-con">
      <h2 className="ub-con__h">What this design can’t control</h2>
      <ul className="ub-con__list">
        {items.map((c) => (
          <li key={c.t}>
            <div className="ub-con__tile">{c.art}</div>
            <p className="ub-con__who">{c.who}</p>
            <h3 className="ub-con__t">{c.t}</h3>
            <p className="ub-con__d">{c.d}</p>
            <div className="ub-con__did">
              <p><b>What I did:</b> {c.did}</p>
              <a href={`#${c.to}`}>{c.l}</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
