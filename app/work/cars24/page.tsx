import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import CaseStudyLayout, { type Toc } from "@/components/CaseStudyLayout";
import C24Bar from "@/components/C24Bar";

export const metadata: Metadata = {
  title: "Cars24 Sell Car — an estimate sellers can plan around · Ajay Srivastava",
  description:
    "Independent concept. Sellers book an inspection on an online price range and 4 in 10 final offers land below it. Catching variant and condition gaps before booking, with eight decision records and an expected-impact model."
};

// The page wears the Cars24 Foundations: Montserrat, USAFA Blue as the accent,
// Russian Violet text, Yellow Orange only where the money goes wrong.
const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap"
});

const ACCENT = "#0059A3";

const TOC: Toc[] = [
  { id: "s-overview", num: "01", label: "Overview" },
  { id: "s-why", num: "02", label: "Why it happens" },
  { id: "s-bet", num: "03", label: "The bet" },
  { id: "s-flow", num: "04", label: "Complete flow" },
  { id: "s-decisions", num: "05", label: "Decisions" },
  { id: "s-before-after", num: "06", label: "Before vs after" },
  { id: "s-impact", num: "07", label: "Impact" }
];

const causes = [
  {
    t: "The form prices the wrong car",
    b: <>Cars24: 4 in 10 inspected cars have a variant mismatch (worth 15–20% of price); 6 in 10 differ in condition. Variants are picked by name.</>
  },
  {
    t: "The range hides what it assumes",
    b: <>No condition is asked before the estimate. Cars24&apos;s FAQ says it assumes “picture-perfect condition”. The UI says “best price”.</>
  },
  {
    t: "A paid plan is pitched at the doorstep",
    b: <>Turns a price correction into “I was baited”. 13 of 22 seller-side 1-star Play reviews I sampled mention a plan or fee. <strong>Policy, not screens: flagged to Ops.</strong></>,
    policy: true
  }
];

type Decision = { t: string; evidence: string; ux: string; biz: string; trade: string; rejected: string };

const decisions: Decision[] = [
  {
    t: "Fix the input before explaining the offer",
    evidence: "Cars24’s top driver of below-range prices is variant mismatch (4 in 10 inspections), then undeclared condition. Both are knowable before booking.",
    ux: "Prevent the error instead of explaining it later. Error prevention beats error recovery.",
    biz: "Every inspection that ends in a decline is cost with no commission. Catching gaps before booking saves visits.",
    trade: "Fewer, better bookings. The booking rate may dip.",
    rejected: "Lead with the price bridge: it explains after the fact and depends on unconfirmed ML attribution."
  },
  {
    t: "Pick the variant by what you see, base first",
    evidence: "Live flow: names only, top model first, tagged “TOP MODEL”. Spinny lists base first and offers “I don’t know my variant”.",
    ux: "Recognition over recall. Order shouldn’t nudge sellers upward. A no-blame “Not sure” path to the plate or 2 visual questions.",
    biz: "A correct variant removes a 15–20% price swing before the inspector travels.",
    trade: "Needs a variant-to-feature table per model-year. Start with the top models by volume.",
    rejected: "Make variant optional: keeps the biggest error in the estimate."
  },
  {
    t: "Ask six condition questions before the estimate",
    evidence: "Zero condition questions today. The FAQ says the range assumes “picture-perfect condition”.",
    ux: "Each answer moves the range live, so effort pays back at once. “Not sure” is always allowed; required means answered, not perfect.",
    biz: "Optimistic sellers see a realistic number before booking: fewer declines after inspection.",
    trade: "About a minute more. Some optimistic sellers will drop off; watch flow completion.",
    rejected: "One “general condition” slider: hides the factors that cost most."
  },
  {
    t: "Say what the number is",
    evidence: "Entry copy says “BEST PRICE” and “best price guarantee”. The CEO calls the range a prediction.",
    ux: "“Likely range for your car as described”, a confidence label, and assumptions one tap away. Never “guaranteed”.",
    biz: "An honest anchor cuts “bait” reviews. A published track record (Phase 2) differentiates from inflated competitor ranges.",
    trade: "Marketing loses a hook on this screen. Homepage copy stays Brand’s call; I own the estimate screens.",
    rejected: "Just lower the range: loses leads, no trust gain."
  },
  {
    t: "Keep the login gate, make consent honest",
    evidence: "Today: OTP before the estimate, WhatsApp and partner-address boxes pre-ticked. Play reviews describe 5–7 calls a day after a price check.",
    ux: "Gate after the condition check, when the seller has invested and the reason (save your estimate) is clear. Optional boxes start unticked.",
    biz: "Lead capture stays. Fewer WhatsApp opt-ins, fewer spam complaints. Partner-data sharing removed pending Legal review.",
    trade: "Lower marketing opt-in rate.",
    rejected: "Remove the gate: Cars24 needs the number to arrange inspections, and it’s not my call."
  },
  {
    t: "Show every cost before booking; plan pitch goes to Ops",
    evidence: "“Absolutely free” vs ₹99–299; service charge shown after inspection; plans or fees in 13 of 22 seller-side 1-star reviews sampled.",
    ux: "One cost summary on the estimate. The booked screen says plans are optional and their terms live in the app.",
    biz: "Fewer refund requests and disputes. Plan revenue may dip if it only sold under pressure.",
    trade: "Design can’t stop doorstep selling. It’s a written recommendation to Ops, not a screen.",
    rejected: "Design in-app plan screens as if the policy had already changed."
  },
  {
    t: "Explain the offer later, not first (Phase 3)",
    evidence: "An itemised bridge needs the pricing model to attribute ₹ to each finding. Unconfirmed.",
    ux: "When the offer lands below range: each change with a photo and “Question this”, plus a refund prompt for plan buyers.",
    biz: "Could lift acceptance among below-range sellers; also invites disputes per line item.",
    trade: "The most impressive screen ships last.",
    rejected: "Keep explaining by phone (today’s behaviour)."
  },
  {
    t: "Judge it on cars acquired per 1,000 valuations",
    evidence: "Acceptance rate alone rises if fewer optimistic sellers book, which would hide a shrinking funnel.",
    ux: "Primary signal: offer acceptance. Explainer: in-range rate. Guardrails: booking rate (max drop agreed up front, e.g. 5%), flow completion, payout per car.",
    biz: "Ties the redesign to unit economics under a commission model, not to a single funnel step.",
    trade: "Slower to move; needs a 4–6 week test across cities.",
    rejected: "Use booking rate as success: it rewards the inflated range."
  }
];

const beforeAfter: [string, string, string][] = [
  ["Variant", "Names only, top model first, tagged “TOP MODEL”. No help if unsure.", "Feature cards, base first. “Not sure” → find from plate, or 2 look-at-the-car questions."],
  ["Condition", "Not asked before the estimate.", "6 questions that move price most, required, “Not sure” allowed, range updates live."],
  ["What the number claims", "“Best price”, “best price guarantee”; FAQ says it assumes perfect condition.", "“Likely range for your car as described” + confidence + what it assumes."],
  ["Login consent", "WhatsApp and partner-address boxes pre-ticked.", "One optional box, unticked. Reason for the OTP stated: save your estimate."],
  ["Costs", "“Free” vs ₹99–299; service charge after inspection; plans pitched at the door.", "One cost summary before booking; plans optional with terms in-app. Doorstep selling → Ops."],
  ["When gaps surface", "At inspection, after the visit is paid for.", "On the phone, before booking, while the seller can still adjust."],
  ["Why the offer moved", "Explained by phone, often with pressure to accept.", "Itemised in-app with photos (Phase 3, needs ML attribution)."],
  ["Seller effort", "~10 single-choice screens, then OTP.", "4 steps (plate fills basics) + 6 questions, then OTP. Roughly a minute more; to be timed in testing."]
];

const chain = [
  { k: "Design change", v: "Variant by features, condition before estimate, honest claim" },
  { k: "Behaviour", v: "Sellers enter the car they own; expectations match reality" },
  { k: "Product", v: "Fewer variant overrides, higher in-range rate, higher acceptance" },
  { k: "Business", v: "Lower inspection cost per car; fewer refunds and “bait” reviews" }
];

const model = {
  head: ["Scenario", "Inspections", "Below range", "Accept if below", "Sales", "Cost / car"],
  rows: [
    ["Today", "1,00,000", "40%", "15%", "33,000", "₹2,424"],
    ["Conservative", "97,000", "35%", "18%", "34,484 (+4.5%)", "₹2,250"],
    ["Moderate", "95,000", "30%", "22%", "36,195 (+9.7%)", "₹2,100"],
    ["Optimistic", "93,000", "25%", "25%", "37,200 (+12.7%)", "₹2,000"]
  ]
};

export default function Cars24CaseStudy() {
  return (
    <CaseStudyLayout toc={TOC} accent={ACCENT}>
      <div className={`c24 ${montserrat.variable}`}>
        <section className="cs-hero cs-hero--video">
          <img
            className="cs-hero__video"
            src="/me/thumbnail_cars24.png"
            alt="Five screens from the redesigned Cars24 sell-car flow: car, variant, condition, estimate and offer"
            loading="eager"
            fetchPriority="high"
            width={1920}
            height={1200}
            decoding="async"
          />
        </section>

        <header className="cs-title">
          <div className="cs-tags">
            <span className="cs-tag">Case Study</span>
            <span className="cs-tag">Independent concept</span>
            <span className="cs-tag">Mobile · Automotive</span>
          </div>
          <h1 className="cs-title__h">Cars24 Sell Car: an estimate sellers can plan around</h1>
          <p className="cs-title__lead">
            Sellers book an inspection on an online price range. For 4 in 10 of them, the final offer
            lands below it, and it feels like bait. This redesign catches variant and condition gaps on
            the phone, before booking, instead of at the doorstep.
          </p>
          <p className="c24-disclaim">
            Not affiliated with Cars24. No internal data; every business number marked “assumed” is mine.
          </p>
        </header>

        <div className="cs-meta">
          <div className="cs-meta__col"><span className="cs-meta__k">Role</span><span className="cs-meta__v">Product Designer</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Timeline</span><span className="cs-meta__v">Nov 2026</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Team</span><span className="cs-meta__v">Solo</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Skills</span><span className="cs-meta__v">Flow design · UX writing · Decision records · Impact model</span></div>
        </div>

        {/* Overview — the problem, in Cars24's own published numbers */}
        <section className="cs-sec" id="s-overview">
          <p className="cs-eyebrow">The problem</p>
          <h2 className="cs-h2">The final offer lands below the range for 4 in 10 sellers</h2>

          <C24Bar
            segs={[
              { pct: 35, label: "Inside the range", tone: "in" },
              { pct: 25, label: "Above it", tone: "above" },
              { pct: 40, label: "Below it", tone: "below" }
            ]}
          />
          <p className="cs-note">
            Final auction price vs online range, Cars24 seller inspections FY 2025-26, as published by
            Cars24 (Jun 2026). 1,00,000+ inspections a month.
          </p>

          <p className="cs-lead">
            Cars24&apos;s CEO calls this gap “the most persistent seller complaint”. Every inspection that
            ends in a decline is cost with no commission.
          </p>

          <div className="cs-callout">
            <p className="cs-callout__label">I walked the live flow, 14 Nov 2026</p>
            <ul className="c24-seen">
              <li>Variants shown as names only, top model first</li>
              <li>Zero condition questions before the estimate</li>
              <li>Estimate behind a phone OTP with two consent boxes pre-ticked</li>
              <li>“Best price guarantee” on the entry screen</li>
            </ul>
          </div>
        </section>

        {/* Why it happens */}
        <section className="cs-sec" id="s-why">
          <p className="cs-eyebrow">Why it happens</p>
          <h2 className="cs-h2">The form, the claim and the doorstep</h2>
          <ul className="c24-causes">
            {causes.map((c) => (
              <li key={c.t} className={c.policy ? "is-policy" : undefined}>
                <h3 className="c24-causes__t">{c.t}</h3>
                <p className="c24-causes__b">{c.b}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Who, and the bet */}
        <section className="cs-sec" id="s-bet">
          <p className="cs-eyebrow">Who, and the bet</p>
          <h2 className="cs-h2">Catch the gap while the seller can still adjust</h2>

          <div className="cs-impact cs-impact--pair">
            <div className="cs-impact__card">
              <span className="cs-impact__k">Most hurt</span>
              <p className="c24-card__p">
                Infrequent sellers who don&apos;t know their trim name, and sellers with an undeclared
                repaint, CNG kit or accident.
              </p>
            </div>
            <div className="cs-impact__card">
              <span className="cs-impact__k">Success means</span>
              <p className="c24-card__p">
                More offers land inside the range shown, and more inspected sellers accept,{" "}
                <strong>without fewer cars acquired per 1,000 valuations.</strong>
              </p>
            </div>
          </div>

          <div className="cs-callout">
            <p className="cs-callout__label">How might we</p>
            <p className="cs-callout__quote">
              help sellers get an estimate for the car they actually own, by catching variant and
              condition gaps before booking, while keeping the flow quick enough that honest sellers
              still book?
            </p>
          </div>
        </section>

        {/* Complete flow — exported from Figma exactly as designed */}
        <section className="cs-sec" id="s-flow">
          <p className="cs-eyebrow">Complete flow</p>
          <figure className="cs-wide c24-flow">
            <img
              src="/case/cars24/complete-flow.png"
              alt="Complete flow: every screen from the registration number to the seller's answer on the offer, with the decisions where it branches"
              width={6168}
              height={2208}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <p className="cs-note">Tap the flow to open it full size.</p>
        </section>

        {/* Decision records */}
        <section className="cs-sec" id="s-decisions">
          <p className="cs-eyebrow">Decision records</p>
          <h2 className="cs-h2">Eight decisions, the evidence behind each, and what I gave up</h2>
          <p className="cs-lead cs-lead--sm">
            Evidence = Cars24&apos;s published data, my live walk-through (14 Nov 2026), and public
            reviews. Nothing here is internal Cars24 data.
          </p>

          <div className="c24-decs">
            {decisions.map((d) => (
              <article className="c24-dec" key={d.t}>
                <h3 className="c24-dec__t">{d.t}</h3>
                <dl className="c24-dec__rows">
                  <dt>Evidence</dt><dd>{d.evidence}</dd>
                  <dt>UX thinking</dt><dd>{d.ux}</dd>
                  <dt>Business thinking</dt><dd>{d.biz}</dd>
                </dl>
                <div className="c24-dec__trade">
                  <span className="c24-dec__k">Trade-off I accepted</span>
                  <p>{d.trade}</p>
                </div>
                <p className="c24-dec__rej"><span>Rejected</span>{d.rejected}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Before vs after */}
        <section className="cs-sec" id="s-before-after">
          <p className="cs-eyebrow">Before vs after</p>
          <h2 className="cs-h2">The surprise moves from the doorstep to the phone screen</h2>

          <div className="cs-tablewrap">
            <table className="cs-table c24-ba">
              <thead>
                <tr>
                  <th>Area</th>
                  <th className="c24-ba__before">Before (observed)</th>
                  <th className="c24-ba__after">After (proposed)</th>
                </tr>
              </thead>
              <tbody>
                {beforeAfter.map(([area, before, after]) => (
                  <tr key={area}>
                    <td><strong>{area}</strong></td>
                    <td>{before}</td>
                    <td>{after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cs-callout">
            <p className="cs-callout__label">What stays the same, on purpose</p>
            <p className="c24-card__p">
              Plate-first entry, the login gate, doorstep inspection, the dealer auction and its upside
              (25% beat the range), non-binding offer, payment before pickup, Seller Kavach.
            </p>
          </div>
        </section>

        {/* Impact — expected, not measured */}
        <section className="cs-sec" id="s-impact">
          <p className="cs-eyebrow">Impact, expected not measured</p>
          <h2 className="cs-h2">Fewer bookings can still mean more cars</h2>
          <p className="c24-status">
            Expected impact: <strong>hypothesis</strong>
            <span aria-hidden> · </span>Usability validated: <strong>not yet</strong>
            <span aria-hidden> · </span>Measured in production: <strong>none</strong>
          </p>

          <ol className="c24-chain">
            {chain.map((c) => (
              <li key={c.k}>
                <span className="c24-chain__k">{c.k}</span>
                <span className="c24-chain__v">{c.v}</span>
              </li>
            ))}
          </ol>
          <p className="cs-lead cs-lead--sm">
            Holds only if most of the 40% comes from inputs rather than demand drift, and mismatches are
            mostly honest. If sellers inflate on purpose, the fix becomes verification (plate, photos),
            not guidance.
          </p>

          <h3 className="cs-h3">Illustrative model, per 1,00,000 inspections a month</h3>
          <div className="cs-tablewrap">
            <table className="cs-table c24-model">
              <thead><tr>{model.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {model.rows.map((r) => (
                  <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <td key={i}><strong>{c}</strong></td> : <td key={i}>{c}</td>))}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="cs-note">
            Real (Cars24): 1,00,000+ inspections/month and 40% below range. Assumed (mine): acceptance
            45% when in/above range, the “accept if below” rates, ₹800 per inspection, and every scenario
            row. A shape, not a forecast.
          </p>

          <div className="cs-impact cs-impact--pair c24-test">
            <div className="cs-impact__card">
              <span className="cs-impact__k">Proposed A/B test</span>
              <p className="c24-card__p">
                50/50 on new valuation sessions, 3 cities, 4–6 weeks. About 8,800 inspected sellers per
                arm to detect 33% → 35% acceptance at 95% confidence and 80% power (assumed baseline).
              </p>
            </div>
            <div className="cs-impact__card">
              <span className="cs-impact__k">Ship if, stop if</span>
              <p className="c24-card__p">
                <strong>Ship:</strong> cars per 1,000 valuations flat or up, acceptance up, payout per car
                steady. <strong>Stop:</strong> booking rate falls past the agreed limit, or in-range rate
                doesn&apos;t move.
              </p>
            </div>
          </div>

          <p className="cs-note c24-credit">
            Unofficial student concept. Not affiliated with or endorsed by CARS24 Services Pvt. Ltd.
            Visual language follows the CARS24 design system study by Ankit Prakash and Vivek Vikrant
            Mohanty (Behance, 2020).
          </p>
        </section>
      </div>
    </CaseStudyLayout>
  );
}
