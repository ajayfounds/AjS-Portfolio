import type { Metadata } from "next";
import CaseStudyLayout, { type Toc } from "@/components/CaseStudyLayout";
import C24Bar from "@/components/C24Bar";
import InViewOnce from "@/components/InViewOnce";
import { ARCHIVED } from "@/lib/archive";
import { rcTheme } from "@/lib/rcFonts";
import type { CSSProperties } from "react";

export const metadata: Metadata = {
  title: "Cars24 Sell Car — an estimate sellers can plan around · Ajay Srivastava",
  description:
    "Independent concept. Sellers book an inspection on an online price range and 4 in 10 final offers land below it. Catching variant and condition gaps before booking, with eight decision records and an expected-impact model."
};

// The page is the shared project-page theme (rcTheme); Geist, the Superblue accent and the
// diagrams are Cars24's, in the .c24 rules of globals.css.
const ACCENT = "#4736FE";

const TOC: Toc[] = [
  { id: "s-overview", num: "01", label: "Overview" },
  { id: "s-why", num: "02", label: "Why it happens" },
  { id: "s-bet", num: "03", label: "The bet" },
  { id: "s-flow", num: "04", label: "Complete flow" },
  { id: "s-decisions", num: "05", label: "Decisions", star: true },
  { id: "s-screens", num: "06", label: "UI screens", star: true },
  { id: "s-before-after", num: "07", label: "Before vs after" },
  ...(ARCHIVED.cars24DesignSystem ? [] : [{ id: "s-design-system", num: "08", label: "Design system" }]),
  { id: "s-impact", num: ARCHIVED.cars24DesignSystem ? "08" : "09", label: "Impact" }
];

type Decision = { t: string; evidence: string; ux: string; biz: string; trade: string; rejected: string };

// The final screens at 3x, untouched, in the flow's own order.
type Screen = { n: string; t: string; f: string; h: number };
const screenGroups: { t: string; items: Screen[] }[] = [
  {
    t: "Getting to an estimate",
    items: [
      { n: "1", t: "Car", f: "car", h: 2532 },
      { n: "1a", t: "Enter details", f: "details", h: 2532 },
      { n: "2", t: "Variant", f: "variant", h: 2532 },
      { n: "2a", t: "Variant helper", f: "helper", h: 2532 },
      { n: "3", t: "Condition", f: "condition", h: 2844 },
      { n: "4", t: "Verify number", f: "number", h: 2532 },
      { n: "4a", t: "Enter code", f: "code", h: 2532 }
    ]
  },
  {
    t: "The estimate and the offer",
    items: [
      { n: "5", t: "Estimate", f: "estimate", h: 4428 },
      { n: "5a", t: "Saved", f: "saved", h: 2532 },
      { n: "5b", t: "Pick a slot", f: "slot", h: 2544 },
      { n: "6", t: "Booked", f: "booked", h: 3312 },
      { n: "7", t: "Offer", f: "offer", h: 3900 },
      { n: "7a", t: "Accepted", f: "accepted", h: 2916 },
      { n: "8", t: "Declined", f: "declined", h: 2532 }
    ]
  }
];

const designSystem = [
  { f: "colour", t: "Colours", h: 3848 },
  { f: "type", t: "Typography", h: 3880 },
  { f: "parts", t: "Components", h: 4152 },
  { f: "shape", t: "Shape, space and photos", h: 3784 }
];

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

// the case in four numbers
const short: { k: string; n: string; d: string }[] = [
  { k: "Problem", n: "4 in 10", d: "final offers land below the online range" },
  { k: "Cause", n: "0", d: "condition questions before the estimate today" },
  { k: "Fix", n: "6", d: "condition questions and a variant you can see, before booking" },
  { k: "Judge", n: "per 1,000", d: "cars acquired per 1,000 valuations, not bookings" }
];

// the seller's path, used by the cause map and the shift diagram
const stages = ["Enter the car", "See the estimate", "Book inspection", "Doorstep inspection", "Final offer"];

// fewer bookings, more cars: both indexed to today = 100 (from the illustrative model)
const slope = [
  { k: "Today", insp: 100, sales: 100, inspL: "1,00,000", salesL: "33,000", cost: "₹2,424" },
  { k: "Conservative", insp: 97, sales: 104.5, inspL: "97,000", salesL: "34,484", cost: "₹2,250" },
  { k: "Moderate", insp: 95, sales: 109.7, inspL: "95,000", salesL: "36,195", cost: "₹2,100" },
  { k: "Optimistic", insp: 93, sales: 112.7, inspL: "93,000", salesL: "37,200", cost: "₹2,000" }
];
const sx = (i: number) => 10 + i * 25; // % across
const sy = (v: number) => ((115 - v) / 25) * 100; // % down, 90..115 range

const Dots = ({ n, of, label }: { n: number; of: number; label: string }) => (
  <span className="c24-dots" role="img" aria-label={label}>
    {Array.from({ length: of }, (_, i) => <i key={i} className={i < n ? "on" : ""} />)}
  </span>
);

const v = (o: Record<string, string | number>) => o as CSSProperties;

export default function Cars24CaseStudy() {
  return (
    <CaseStudyLayout toc={TOC} accent={ACCENT} className={`${rcTheme} c24-page`}>
      <div className="c24">
        <section className="cs-hero cs-hero--video">
          <img
            className="cs-hero__video"
            src="/me/thumbnail_cars24.webp"
            alt="Five screens from the redesigned Cars24 sell-car flow: car, variant, condition, estimate and offer"
            loading="eager"
            fetchPriority="high"
            width={2880}
            height={1800}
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
            Sellers book an inspection on an online price range. For 4 in 10, the final offer lands below
            it and feels like bait. This redesign catches variant and condition gaps on the phone, before
            booking, not at the doorstep.
          </p>
          <div className="c24-disclaim">
            <p className="c24-disclaim__k">Note</p>
            <p>
              I&apos;m not affiliated with Cars24 and had no internal data, so every business number
              marked “assumed” is my own estimate.
            </p>
            <p className="c24-disclaim__key">
              The UI screens follow the brand Cars24 moved to in 2025-26. Everything
              else, the research, the numbers and the flow, follows the app as it was in November
              2026.
            </p>
          </div>
        </header>

        <div className="cs-meta">
          <div className="cs-meta__col"><span className="cs-meta__k">Role</span><span className="cs-meta__v">Product Designer, Researcher</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Timeline</span><span className="cs-meta__v">Nov 2026</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Team</span><span className="cs-meta__v">Solo</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Skills</span><span className="cs-meta__v">Product thinking · UX writing · Decision records · Impact model</span></div>
        </div>

        <div className="c24-short" aria-label="The case in four numbers">
          {short.map((c) => (
            <div key={c.k} className="c24-short__c">
              <p className="c24-short__k">{c.k}</p>
              <p className="c24-short__n">{c.n}</p>
              <p className="c24-short__d">{c.d}</p>
            </div>
          ))}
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

          <blockquote className="c24-quote">
            <p>“The most persistent seller complaint”</p>
            <footer>Cars24&apos;s CEO, on this gap. Every inspection that ends in a decline is cost with no commission</footer>
          </blockquote>

          <div className="c24-label">
            <span>What I saw walking the live flow, 14 Nov 2026</span>
            <span className="c24-label__note">wireframes, not screenshots</span>
          </div>
          <ol className="c24-audit">
            <li>
              <div className="c24-wf" aria-hidden="true">
                <span className="c24-wf__bar" />
                <span className="c24-wf__h" />
                <span className="c24-wf__hit c24-wf__hit--pill">Best price guarantee</span>
                <span className="c24-wf__line" /><span className="c24-wf__line c24-wf__line--s" />
                <span className="c24-wf__btn" />
              </div>
              <p>“Best price guarantee” on the entry screen</p>
            </li>
            <li>
              <div className="c24-wf" aria-hidden="true">
                <span className="c24-wf__bar" />
                <span className="c24-wf__row c24-wf__hit"><i /><em>TOP MODEL</em></span>
                <span className="c24-wf__row"><i /></span>
                <span className="c24-wf__row"><i /></span>
                <span className="c24-wf__row"><i /></span>
              </div>
              <p>Variants as names only, top model first</p>
            </li>
            <li>
              <div className="c24-wf" aria-hidden="true">
                <span className="c24-wf__bar" />
                <span className="c24-wf__price">₹ range</span>
                <span className="c24-wf__hit c24-wf__empty">no condition asked</span>
                <span className="c24-wf__btn" />
              </div>
              <p>Zero condition questions before the estimate</p>
            </li>
            <li>
              <div className="c24-wf" aria-hidden="true">
                <span className="c24-wf__bar" />
                <span className="c24-wf__field" />
                <span className="c24-wf__hit c24-wf__checks"><span><b />WhatsApp</span><span><b />Partners</span></span>
                <span className="c24-wf__btn" />
              </div>
              <p>Estimate behind an OTP, two consent boxes pre-ticked</p>
            </li>
          </ol>
        </section>

        {/* Why it happens */}
        <section className="cs-sec" id="s-why">
          <p className="cs-eyebrow">Why it happens</p>
          <h2 className="cs-h2">The form, the claim and the doorstep</h2>
          <ol className="c24-rail" aria-label="Where on the seller's path each cause strikes">
            {stages.map((st, i) => (
              <li key={st} className={i === 0 || i === 1 || i === 3 ? "is-cause" : i === 4 ? "is-gap" : ""}>
                <span className="c24-rail__dot" />
                <span className="c24-rail__t">{st}</span>
                {i === 4 && <span className="c24-rail__gap">the gap shows up here</span>}
              </li>
            ))}
          </ol>

          <div className="c24-causes2">
            <article>
              <p className="c24-at">at: Enter the car</p>
              <h3 className="c24-causes2__t">The form prices the wrong car</h3>
              <div className="c24-stat">
                <Dots n={4} of={10} label="4 in 10" />
                <p><strong>4 in 10</strong> inspected cars have a variant mismatch, worth 15–20% of price</p>
              </div>
              <div className="c24-stat">
                <Dots n={6} of={10} label="6 in 10" />
                <p><strong>6 in 10</strong> differ in condition. Variants are picked by name</p>
              </div>
              <p className="c24-src">Cars24, published</p>
            </article>
            <article>
              <p className="c24-at">at: See the estimate</p>
              <h3 className="c24-causes2__t">The range hides what it assumes</h3>
              <div className="c24-vs">
                <p><span>The UI says</span>“Best price”</p>
                <p><span>The FAQ says it assumes</span>“Picture-perfect condition”</p>
              </div>
              <p className="c24-src">No condition is asked before the estimate</p>
            </article>
            <article className="is-policy">
              <p className="c24-at">at: Doorstep inspection</p>
              <h3 className="c24-causes2__t">A paid plan is pitched at the doorstep</h3>
              <div className="c24-stat">
                <Dots n={13} of={22} label="13 of 22" />
                <p><strong>13 of 22</strong> seller-side 1-star Play reviews I sampled mention a plan or fee</p>
              </div>
              <p className="c24-flag">Policy, not screens: flagged to Ops</p>
            </article>
          </div>
        </section>

        {/* Who, and the bet */}
        <section className="cs-sec" id="s-bet">
          <p className="cs-eyebrow">Who, and the bet</p>
          <h2 className="cs-h2">Catch the gap while the seller can still adjust</h2>

          <div className="c24-shift" aria-label="When the seller finds out the real price">
            <div className="c24-shift__head" aria-hidden="true">
              <span />
              {stages.map((st) => <span key={st}>{st}</span>)}
            </div>
            <div className="c24-shift__row">
              <span className="c24-shift__k">Today</span>
              <div className="c24-shift__track">
                <span className="c24-shift__pin c24-shift__pin--late" style={v({ "--at": 4 })}>surprise after the visit</span>
              </div>
            </div>
            <div className="c24-shift__row c24-shift__row--new">
              <span className="c24-shift__k">Redesign</span>
              <div className="c24-shift__track">
                <span className="c24-shift__pin" style={v({ "--at": 1 })}>gaps show before booking</span>
              </div>
            </div>
          </div>

          <div className="c24-who">
            <div>
              <p className="c24-label"><span>Most hurt</span></p>
              <ul className="c24-chips">
                <li>Infrequent sellers who don&apos;t know their trim name</li>
                <li>Sellers with an undeclared repaint, CNG kit or accident</li>
              </ul>
            </div>
            <div>
              <p className="c24-label"><span>Success means</span></p>
              <ul className="c24-kpis">
                <li><span className="c24-kpis__a c24-kpis__a--up" aria-label="up" />More offers inside the range shown</li>
                <li><span className="c24-kpis__a c24-kpis__a--up" aria-label="up" />More inspected sellers accept</li>
                <li><span className="c24-kpis__a c24-kpis__a--flat" aria-label="not down" />Cars acquired per 1,000 valuations, not down</li>
              </ul>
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

        {/* Complete flow — exactly as designed */}
        <section className="cs-sec" id="s-flow">
          <p className="cs-eyebrow">Complete flow</p>
          <figure className="cs-wide c24-flow">
            <img
              src="/case/cars24/flow.webp"
              alt="Complete flow: every screen from the registration number to the seller's answer on the offer, with the decisions where it branches"
              width={6040}
              height={4010}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <p className="cs-note">Tap the flow to open it full size.</p>
        </section>

        {/* Decision records */}
        <section className="cs-sec" id="s-decisions">
          <p className="cs-eyebrow">Decision records</p>
          <h2 className="cs-h2">Eight decisions, each with what I gave up</h2>
          <p className="cs-lead cs-lead--sm">
            Evidence comes from Cars24&apos;s published data, my walk-through on 14 Nov 2026 and public reviews.
            Open any card for the full record.
          </p>

          <div className="c24-decs2">
            {decisions.map((d) => (
              <article className="c24-d" key={d.t}>
                <h3 className="c24-d__t">{d.t}</h3>
                <p className="c24-d__give"><span>Gave up</span>{d.trade}</p>
                <details className="c24-d__more">
                  <summary>Evidence and reasoning</summary>
                  <dl>
                    <dt>Evidence</dt><dd>{d.evidence}</dd>
                    <dt>UX thinking</dt><dd>{d.ux}</dd>
                    <dt>Business thinking</dt><dd>{d.biz}</dd>
                    <dt>Rejected</dt><dd className="c24-d__rej">{d.rejected}</dd>
                  </dl>
                </details>
              </article>
            ))}
          </div>
        </section>

        {/* Before vs after */}
        {/* Final UI screens, as exported */}
        <section className="cs-sec" id="s-screens">
          <p className="cs-eyebrow">UI screens</p>
          <h2 className="cs-h2">Fourteen screens, from the car to the answer on the offer</h2>
          <p className="cs-note">In flow order. Tap any screen to open it full size.</p>
          {screenGroups.map((g) => (
            <div key={g.t} className="c24-screens">
              <h3 className="cs-h3">{g.t}</h3>
              <div className="c24-screens__grid">
                {g.items.map((sc) => (
                  <figure key={sc.f} className="cs-shot c24-screen">
                    <figcaption><span className="c24-screen__n">{sc.n}</span><span className="cs-shot__t">{sc.t}</span></figcaption>
                    <img
                      src={`/case/cars24/screens/${sc.f}.webp`}
                      alt={`Screen ${sc.n}: ${sc.t}`}
                      width={1170}
                      height={sc.h}
                      style={{ aspectRatio: `1170 / ${sc.h}` }}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="cs-sec" id="s-before-after">
          <p className="cs-eyebrow">Before vs after</p>
          <h2 className="cs-h2">The surprise moves from the doorstep to the phone screen</h2>

          <div className="c24-effort" aria-label="Seller effort before and after">
            <div className="c24-effort__row">
              <span className="c24-effort__k">Before</span>
              <div className="c24-effort__steps">
                {Array.from({ length: 10 }, (_, i) => <i key={i} className="c24-sc" />)}
                <span className="c24-tag">OTP</span>
                <span className="c24-tag">estimate</span>
                <span className="c24-tag c24-tag--bad">surprise at the doorstep</span>
              </div>
              <span className="c24-effort__n">~10 single-choice screens</span>
            </div>
            <div className="c24-effort__row c24-effort__row--new">
              <span className="c24-effort__k">After</span>
              <div className="c24-effort__steps">
                <span className="c24-tag c24-tag--blue">plate fills basics</span>
                {Array.from({ length: 3 }, (_, i) => <i key={i} className="c24-sc c24-sc--blue" />)}
                {Array.from({ length: 6 }, (_, i) => <i key={i} className="c24-q" />)}
                <span className="c24-tag">OTP</span>
                <span className="c24-tag c24-tag--blue">estimate + confidence</span>
              </div>
              <span className="c24-effort__n">4 steps + 6 questions</span>
            </div>
            <p className="c24-src">Roughly a minute more. To be timed in testing</p>
          </div>

          <div className="cs-tablewrap c24-bawrap">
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
                    <td data-k="Before">{before}</td>
                    <td data-k="After">{after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="c24-label c24-label--top"><span>What stays the same, on purpose</span></div>
          <ul className="c24-chips c24-chips--keep">
            {["Plate-first entry", "The login gate", "Doorstep inspection", "The dealer auction (25% beat the range)", "Non-binding offer", "Payment before pickup", "Seller Kavach"].map((k) => <li key={k}>{k}</li>)}
          </ul>
        </section>

        {/* Impact — expected, not measured */}
        {/* Design system, as exported */}
        {/* archived: see lib/archive.ts */}
        {!ARCHIVED.cars24DesignSystem && (
          <section className="cs-sec" id="s-design-system">
            <p className="cs-eyebrow">Design system</p>
            <h2 className="cs-h2">Colours, type and components</h2>
            <div className="c24-ds">
              {designSystem.map((d) => (
                <figure key={d.f} className="cs-plate c24-ds__item">
                  <figcaption className="cs-shot__t">{d.t}</figcaption>
                  <img
                    src={`/case/cars24/design-system/${d.f}.webp`}
                    alt={`Cars24 design system: ${d.t.toLowerCase()}`}
                    width={1800}
                    height={d.h}
                    style={{ aspectRatio: `1800 / ${d.h}` }}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ))}
            </div>
            <p className="cs-note">Tap any sheet to open it full size.</p>
          </section>
        )}

        <section className="cs-sec" id="s-impact">
          <p className="cs-eyebrow">Impact, expected not measured</p>
          <h2 className="cs-h2">Fewer bookings can still mean more cars</h2>
          <ul className="c24-pills">
            <li><span className="c24-pills__d c24-pills__d--amber" />Expected impact: <strong>hypothesis</strong></li>
            <li><span className="c24-pills__d" />Usability validated: <strong>not yet</strong></li>
            <li><span className="c24-pills__d" />Measured in production: <strong>none</strong></li>
          </ul>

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

          <div className="c24-label c24-label--top">
            <span>Illustrative model, per 1,00,000 inspections a month</span>
            <span className="c24-label__note">assumed · indexed to today = 100</span>
          </div>
          <p className="c24-legend" aria-hidden="true">
            <span><i className="c24-legend__sales" />Cars bought</span>
            <span><i className="c24-legend__insp" />Inspections</span>
          </p>
          <InViewOnce className="c24-slope">
            <div className="c24-slope__plot">
              <span className="c24-slope__base" style={{ top: `${sy(100)}%` }}><em>today</em></span>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <polyline className="c24-slope__line c24-slope__line--sales" pathLength={1} points={slope.map((p, i) => `${sx(i)},${sy(p.sales)}`).join(" ")} />
                <polyline className="c24-slope__line c24-slope__line--insp" pathLength={1} points={slope.map((p, i) => `${sx(i)},${sy(p.insp)}`).join(" ")} />
              </svg>
              {slope.map((p, i) => (
                <span key={p.k}>
                  <span className="c24-slope__pt c24-slope__pt--sales" style={{ left: `${sx(i)}%`, top: `${sy(p.sales)}%` }}><b>{p.salesL}</b></span>
                  <span className="c24-slope__pt c24-slope__pt--insp" style={{ left: `${sx(i)}%`, top: `${sy(p.insp)}%` }}><b>{p.inspL}</b></span>
                </span>
              ))}
              <span className="c24-slope__end c24-slope__end--sales" style={{ top: `${sy(112.7)}%` }}>cars bought +12.7%</span>
              <span className="c24-slope__end c24-slope__end--insp" style={{ top: `${sy(93)}%` }}>inspections −7%</span>
            </div>
            <div className="c24-slope__x">
              {slope.map((p, i) => (
                <span key={p.k} style={{ left: `${sx(i)}%` }}><b>{p.k}</b><em>{p.cost} a car</em></span>
              ))}
            </div>
          </InViewOnce>
          <details className="c24-more">
            <summary>The model as a table</summary>
            <div className="cs-tablewrap">
              <table className="cs-table c24-model">
                <thead><tr>{model.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>
                  {model.rows.map((r) => (
                    <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <td key={i}><strong>{c}</strong></td> : <td key={i} data-k={model.head[i]}>{c}</td>))}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
          <p className="cs-note">
            Real (Cars24): 1,00,000+ inspections/month and 40% below range. Assumed (mine): acceptance
            45% when in/above range, the “accept if below” rates, ₹800 per inspection, and every scenario
            row. A shape, not a forecast.
          </p>

          <div className="c24-label c24-label--top"><span>Proposed A/B test</span><span className="c24-label__note">assumed baseline</span></div>
          <ul className="c24-test2">
            <li><b>50/50</b><span>new valuation sessions</span></li>
            <li><b>3</b><span>cities</span></li>
            <li><b>4–6</b><span>weeks</span></li>
            <li><b>~8,800</b><span>inspected sellers per arm</span></li>
            <li><b>33% → 35%</b><span>acceptance to detect, 95% confidence, 80% power</span></li>
          </ul>

          <div className="c24-ship">
            <div className="c24-ship__c c24-ship__c--go">
              <p className="c24-ship__k">Ship if</p>
              <ul>
                <li>Cars per 1,000 valuations flat or up</li>
                <li>Acceptance up</li>
                <li>Payout per car steady</li>
              </ul>
            </div>
            <div className="c24-ship__c c24-ship__c--stop">
              <p className="c24-ship__k">Stop if</p>
              <ul>
                <li>Booking rate falls past the agreed limit</li>
                <li>In-range rate doesn&apos;t move</li>
              </ul>
            </div>
          </div>

          <p className="cs-note c24-credit">
            Unofficial student concept. Not affiliated with or endorsed by CARS24 Services Pvt. Ltd.
            Visual language follows the look of cars24.com in December 2026 and the CARS24 Rebrand
            and Redesign 2025 case study by its design team, Ainesh Chhetri, Swastik Acharya, Manthan
            Kumar, Akshit Malhotra and others (Behance, 2025).
          </p>
        </section>
      </div>
    </CaseStudyLayout>
  );
}
