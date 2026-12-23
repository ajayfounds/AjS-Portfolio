import type { CSSProperties, ReactNode } from "react";
import InViewOnce from "@/components/InViewOnce";

/* Payment Limbo: visuals that carry the case study so it can be skimmed.
   Every word here comes from the case study itself; nothing is invented.
   Shapes draw in once on scroll (InViewOnce), and sit still with reduced motion. */

/* ── small inline icons, 1.5px strokes, currentColor ───────────── */
const I = ({ d, className }: { d: string; className?: string }) => (
  <svg className={`upv-ico ${className ?? ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
export const ICON = {
  phone: "M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5zM11 18.5h2",
  bank: "M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3.5 20.5h17",
  shop: "M4 9.5 5.5 4h13L20 9.5M4 9.5h16M4 9.5v10h16v-10M9.5 19.5v-5h5v5",
  headset: "M4.5 14v-2a7.5 7.5 0 0 1 15 0v2M4.5 14a2 2 0 0 0 2 2H8v-5H6.5a2 2 0 0 0-2 2zM19.5 14a2 2 0 0 1-2 2H16v-5h1.5a2 2 0 0 1 2 2zM17 16v1.5a3 3 0 0 1-3 3h-2",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.5V12l3 2",
  shield: "M12 3 5 6v5.5c0 4.2 2.9 7.6 7 9.5 4.1-1.9 7-5.3 7-9.5V6l-7-3zM9 12l2 2 4-4",
  retry: "M20 12a8 8 0 1 1-2.3-5.6M20 4.5v4h-4",
  pin: "M12 21s6.5-5.7 6.5-11A6.5 6.5 0 0 0 5.5 10c0 5.3 6.5 11 6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  check: "M5 12.5 10 17.5 19 7",
  cross: "M7 7l10 10M17 7 7 17",
  arrowDown: "M12 4v15M6 13l6 6 6-6",
  arrowUp: "M12 20V5M6 11l6-6 6 6",
  flat: "M4 12h16M14 6l6 6-6 6",
  quote: "M7 17c-2 0-3-1.5-3-3.5C4 10 6 7.5 9 7M17 17c-2 0-3-1.5-3-3.5 0-3.5 2-6 5-6.5"
};
export const Ico = I;

/* ── 1. The whole case in four lines ───────────────────────────── */
export function Tldr() {
  const rows: { k: string; icon: string; t: ReactNode }[] = [
    { k: "Problem", icon: ICON.phone, t: <>A UPI payment hangs: money is debited, nobody can say where it went, and <b>people pay again</b>.</> },
    { k: "Approach", icon: ICON.clock, t: <>Treat the wait as <b>a sequence of states</b>, from the first second through to the refund.</> },
    { k: "Two rules", icon: ICON.shield, t: <>Never state an outcome the bank hasn&rsquo;t confirmed. <b>Never offer a retry</b> while a double charge is possible.</> },
    { k: "Output", icon: ICON.eye, t: <><b>11 annotated screens</b> and a working prototype. No production data, so impact is a measurement plan.</> }
  ];
  return (
    <InViewOnce className="upv-tldr">
      <p className="upv-tldr__k">The case in 30 seconds</p>
      <ol className="upv-tldr__list">
        {rows.map((r, i) => (
          <li key={r.k} style={{ "--i": i } as CSSProperties}>
            <span className="upv-tldr__icon"><I d={r.icon} /></span>
            <span className="upv-tldr__lbl">{r.k}</span>
            <p>{r.t}</p>
          </li>
        ))}
      </ol>
    </InViewOnce>
  );
}

/* ── 2. Scale: one month of UPI, and the sliver that hangs ─────── */
export function ScaleBar() {
  return (
    <InViewOnce className="upv-scale">
      <div className="upv-scale__row">
        <p className="upv-scale__n">24.07 billion</p>
        <p className="upv-scale__k">UPI payments in a month (NPCI, June 2026)</p>
      </div>
      <div className="upv-scale__bar" aria-hidden="true">
        <span className="upv-scale__all" />
        <span className="upv-scale__sliver" />
      </div>
      <div className="upv-scale__zoom">
        <div className="upv-scale__cell">
          <p className="upv-scale__n upv-scale__n--sm">0.7 to 0.8%</p>
          <p className="upv-scale__k">technical decline rate, down from 8 to 10% in 2016</p>
        </div>
        <span className="upv-scale__eq" aria-hidden="true">=</span>
        <div className="upv-scale__cell upv-scale__cell--hit">
          <p className="upv-scale__n upv-scale__n--sm">~6 million a day</p>
          <p className="upv-scale__k">my own arithmetic, not an official number. Each one is someone looking at their phone at a counter.</p>
        </div>
      </div>
    </InViewOnce>
  );
}

/* ── 3. Four sources, four answers, no time ────────────────────── */
export function FourAnswers({ sources }: { sources: { k: string; v: string }[] }) {
  const icons = [ICON.phone, ICON.bank, ICON.shop, ICON.headset];
  return (
    <InViewOnce className="upv-four">
      <div className="upv-four__grid">
        {sources.map((s, i) => (
          <div className={`upv-four__b upv-four__b--${i}`} key={s.k} style={{ "--i": i } as CSSProperties}>
            <span className="upv-four__who"><I d={icons[i]} />{s.k}</span>
            <p className="upv-four__say">{s.v}</p>
          </div>
        ))}
        <div className="upv-four__you" aria-hidden="true">
          <span className="upv-four__dot" />
          <span>You, at the counter</span>
          <span className="upv-four__time">No time from anyone</span>
        </div>
      </div>
    </InViewOnce>
  );
}

/* ── 4. The panic loop ─────────────────────────────────────────── */
export function PanicLoop() {
  const steps = [
    "Money debited",
    "No outcome, no time",
    "Retrying feels safer than waiting",
    "Pays again",
    "Paid twice. One payment takes days to come back"
  ];
  const R = 118, cx = 160, cy = 150;
  const pts = steps.map((_, i) => {
    const a = (-90 + i * (360 / steps.length)) * (Math.PI / 180);
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  });
  return (
    <InViewOnce className="upv-loop">
      <svg className="upv-loop__svg" viewBox="0 0 320 300" role="img" aria-label="The panic loop: money debited, no outcome and no time, retrying feels safer than waiting, the person pays again, and ends up paid twice.">
        <circle className="upv-loop__ring" cx={cx} cy={cy} r={R} pathLength={1} />
        {pts.map(([x, y], i) => (
          <g key={i} className="upv-loop__node" style={{ "--i": i } as CSSProperties}>
            <circle cx={x} cy={y} r={i === 3 ? 9 : 6} className={i === 3 ? "upv-loop__hot" : "upv-loop__pt"} />
            <text x={cx + (x - cx) * 1.2} y={cy + (y - cy) * 1.2 + 4} textAnchor="middle" className="upv-loop__num">{i + 1}</text>
          </g>
        ))}
        <text x={cx} y={cy - 6} textAnchor="middle" className="upv-loop__c1">the retry</text>
        <text x={cx} y={cy + 14} textAnchor="middle" className="upv-loop__c2">turns a delay into a loss</text>
      </svg>
      <ol className="upv-loop__legend">
        {steps.map((s, i) => (
          <li key={s} className={i === 3 ? "is-hot" : ""}><span>{i + 1}</span>{s}</li>
        ))}
      </ol>
    </InViewOnce>
  );
}

/* ── 5. What the app can know, and when (not to scale) ─────────── */
export function KnowTimeline() {
  const marks: { t: string; k: string; v: string }[] = [
    { t: "0 s", k: "Pay", v: "Money leaves. The bank hasn't answered." },
    { t: "~90 s", k: "First status check", v: "Since 2025 NPCI caps checks. The first minute and a half is uncertain by design." },
    { t: "2 h", k: "At most three checks", v: "The app can't ask every second, so it shouldn't pretend to." },
    { t: "T+1", k: "Person-to-person reversal due", v: "RBI: a failed person-to-person UPI payment has to be reversed by T+1." },
    { t: "T+5", k: "Merchant reversal due", v: "After that the bank owes ₹100 a day, without being asked." }
  ];
  return (
    <InViewOnce className="upv-know">
      <ol className="upv-know__line">
        {marks.map((m, i) => (
          <li key={m.t} style={{ "--i": i } as CSSProperties}>
            <span className="upv-know__t">{m.t}</span>
            <span className="upv-know__dot" aria-hidden="true" />
            <span className="upv-know__k">{m.k}</span>
            <span className="upv-know__v">{m.v}</span>
          </li>
        ))}
      </ol>
      <p className="upv-know__note">Not to scale. Sources: NPCI circular on API usage (April 2025); RBI turnaround-time circular (September 2019).</p>
    </InViewOnce>
  );
}

/* ── 6. Escalation ladder: the tone only rises when the promise slips ─ */
export function Ladder({ rows }: { rows: string[][] }) {
  // worry level the screen is allowed to show, 0 (relief) to 3 (direct)
  const level = [1, 1, 2, 3, 0];
  const tone = ["neutral", "calm", "amber", "direct", "relief"];
  const main = rows.slice(0, 5);
  const branch = rows[5];
  return (
    <InViewOnce className="upv-ladder">
      <div className="upv-ladder__chart" role="list">
        {main.map(([when, screen, t, act], i) => (
          <div className={`upv-ladder__col upv-ladder__col--${tone[i]}`} role="listitem" key={when} style={{ "--i": i, "--h": level[i] } as CSSProperties}>
            <div className="upv-ladder__barwrap" aria-hidden="true"><span className="upv-ladder__bar" /></div>
            <p className="upv-ladder__when">{when}</p>
            <p className="upv-ladder__screen">{screen}</p>
            <p className="upv-ladder__tone">{t}</p>
            <p className="upv-ladder__act">{act}</p>
          </div>
        ))}
      </div>
      <p className="upv-ladder__axis" aria-hidden="true"><span>how loud the screen gets</span></p>
      {branch && (
        <div className="upv-ladder__branch">
          <span className="upv-ladder__branchk">At any point</span>
          <p><b>{branch[0]}</b> → {branch[1]}. <span className="upv-ladder__tone upv-ladder__tone--inline">{branch[2]}</span> {branch[3]}.</p>
        </div>
      )}
    </InViewOnce>
  );
}

/* ── 7. Decisions: what was on the table, what won, what it costs ── */
type Decision = { t: string; problem: string; options: string[]; pick: string; cost: string; won?: number };
export function DecisionCards({ decisions }: { decisions: Decision[] }) {
  return (
    <div className="upv-dec">
      {decisions.map((d, i) => (
        <article className="upv-dec__card" key={d.t}>
          <p className="upv-dec__n">0{i + 1}</p>
          <h4 className="upv-dec__t">{d.t}</h4>
          {d.options.length > 0 && (
            <ul className="upv-dec__opts" aria-label="Options considered">
              {d.options.map((o, j) => (
                <li key={o} className={j === (d.won ?? d.options.length - 1) ? "is-won" : ""}>
                  {j === (d.won ?? d.options.length - 1) ? <I d={ICON.check} /> : <I d={ICON.cross} />}
                  {o}
                </li>
              ))}
            </ul>
          )}
          <p className="upv-dec__cost"><span>Costs</span>{d.cost}</p>
          <details className="upv-more">
            <summary>Why, and the exact choice</summary>
            <p><b>Problem.</b> {d.problem}</p>
            <p><b>Choice.</b> {d.pick}</p>
          </details>
        </article>
      ))}
    </div>
  );
}

/* ── 8. Principles as four tiles ───────────────────────────────── */
export function Principles({ items, not }: { items: string[]; not: string[] }) {
  const icons = [ICON.clock, ICON.retry, ICON.headset, ICON.pin];
  return (
    <InViewOnce className="upv-pr">
      <ol className="upv-pr__grid">
        {items.map((p, i) => (
          <li key={p} style={{ "--i": i } as CSSProperties}>
            <I d={icons[i] ?? ICON.check} />
            <span className="upv-pr__n">0{i + 1}</span>
            <span className="upv-pr__t">{p}</span>
          </li>
        ))}
      </ol>
      <div className="upv-pr__not">
        <p className="upv-pr__notk">Deliberately not designed</p>
        <ul>{not.map((t) => <li key={t}><s>{t.replace(/^No /, "")}</s></li>)}</ul>
      </div>
    </InViewOnce>
  );
}

/* ── 9. Impact: which way each number should move ──────────────── */
export function MetricArrows({ metrics }: { metrics: string[][] }) {
  const icon = (d: string) => (d === "Up" ? ICON.arrowUp : d === "Down" ? ICON.arrowDown : ICON.flat);
  return (
    <InViewOnce className="upv-met">
      {metrics.map(([m, why, dir], i) => (
        <div className={`upv-met__c upv-met__c--${dir.toLowerCase()}`} key={m} style={{ "--i": i } as CSSProperties}>
          <span className="upv-met__dir"><I d={icon(dir)} /><span>{dir}</span></span>
          <p className="upv-met__m">{m}</p>
          <p className="upv-met__why">{why}</p>
        </div>
      ))}
    </InViewOnce>
  );
}

/* ── 10. Journey strip for the screens ─────────────────────────── */
export function JourneyStrip({ groups }: { groups: { h: string; id: string; n: number }[] }) {
  return (
    <nav className="upv-journey" aria-label="Screen groups">
      <ol>
        {groups.map((g, i) => (
          <li key={g.id}>
            <a href={`#${g.id}`}>
              <span className="upv-journey__i">{i + 1}</span>
              <span className="upv-journey__h">{g.h}</span>
              <span className="upv-journey__n">{g.n} {g.n === 1 ? "screen" : "screens"}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ── 11. People: one line each, before the full persona cards ──── */
export function PeopleStrip({ people }: { people: { name: string; tag: string; need: string }[] }) {
  return (
    <ul className="upv-people">
      {people.map((p) => (
        <li key={p.name}>
          <span className="upv-people__av" aria-hidden="true">{p.name.replace(/^Mr\. /, "").charAt(0)}</span>
          <span className="upv-people__name">{p.name}</span>
          <span className="upv-people__tag">{p.tag}</span>
          <span className="upv-people__need">Needs: {p.need}</span>
        </li>
      ))}
    </ul>
  );
}

/* ── 11b. The full persona cards: photo, habits, need and opportunity ── */
type Persona = { name: string; tag: string; img: string; w: number; h: number; intro: string; usage: string[]; failure: string[]; need: string; opp: string };
export function PersonaCards({ people }: { people: Persona[] }) {
  return (
    <div className="upv-cards">
      {people.map((p) => (
        <article className="upv-card" key={p.name}>
          <div className="upv-card__photo"><img src={p.img} alt={`${p.name}, ${p.tag.toLowerCase()}`} width={p.w} height={p.h} loading="lazy" decoding="async" /></div>
          <header className="upv-card__head">
            <h3 className="upv-card__name">{p.name}</h3>
            <p className="upv-card__tag">{p.tag}</p>
            <p className="upv-card__intro">{p.intro}</p>
          </header>
          <div className="upv-card__cols">
            <div><h4>How they use UPI</h4><ul>{p.usage.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div><h4>When a payment hangs</h4><ul>{p.failure.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </div>
          <dl className="upv-card__need">
            <div><dt>Core need</dt><dd>{p.need}</dd></div>
            <div><dt>Design opportunity</dt><dd>{p.opp}</dd></div>
          </dl>
        </article>
      ))}
    </div>
  );
}

/* ── 11c. What people said, photo beside the quote ── */
type Review = { quote: string; name: string; note?: string; meta: string; img: string; w: number; h: number };
export function Reviews({ items }: { items: Review[] }) {
  return (
    <div className="upv-reviews">
      {items.map((t) => (
        <figure className="upv-review" key={t.name}>
          <img src={t.img} alt={t.name} width={t.w} height={t.h} loading="lazy" decoding="async" />
          <div className="upv-review__txt">
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <span className="upv-review__name">{t.name} {t.note && <span>{t.note}</span>}</span>
              <span className="upv-review__meta">{t.meta}</span>
            </figcaption>
          </div>
        </figure>
      ))}
    </div>
  );
}

/* ── 12. What people say, as bubbles ───────────────────────────── */
export function Bubbles({ quotes, notes }: { quotes: string[]; notes: string[] }) {
  return (
    <InViewOnce className="upv-say">
      <div className="upv-say__col">
        <p className="upv-say__k">What people say</p>
        {quotes.map((q, i) => (
          <p className="upv-say__b" key={q} style={{ "--i": i } as CSSProperties}>&ldquo;{q}&rdquo;</p>
        ))}
      </div>
      <div className="upv-say__col">
        <p className="upv-say__k">What I noticed</p>
        <ul className="upv-say__notes">{notes.map((n) => <li key={n}><I d={ICON.eye} />{n}</li>)}</ul>
      </div>
    </InViewOnce>
  );
}
