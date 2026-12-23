import type { Metadata } from "next";
import { rcTheme } from "@/lib/rcFonts";
import CaseStudyLayout, { type Toc } from "@/components/CaseStudyLayout";
import ProtoFlow from "@/components/ProtoFlow";
import { Relay } from "@lucasmarkes/hairline/react";
import {
  Tldr, ScaleBar, FourAnswers, PanicLoop, KnowTimeline, Ladder, DecisionCards,
  Principles, MetricArrows, JourneyStrip, PeopleStrip, PersonaCards, Reviews, Bubbles
} from "@/components/upi/UpiVisuals";

export const metadata: Metadata = {
  title: "Payment Limbo: the minutes after a UPI payment hangs · Ajay Srivastava",
  description:
    "What a UPI app should say while it doesn't know if your money went through, when it should bring in a person, and how it keeps people from paying twice."
};

// calm deep teal: clarity and safety without alarm, the opposite of a red error
// state. 5.5:1 on the card surface, so labels and small text stay legible.
const ACCENT = "#0A6473";
const LIVE = "https://upirecovery.vercel.app/";

const TOC: Toc[] = [
  { id: "s-origin", num: "00", label: "How it started" },
  { id: "s-overview", num: "01", label: "Overview" },
  { id: "s-problem", num: "02", label: "The Problem" },
  { id: "s-users", num: "03", label: "Users" },
  { id: "s-system", num: "04", label: "System reality" },
  { id: "s-flows", num: "05", label: "Core flows", star: true },
  { id: "s-decisions", num: "06", label: "Decision thinking", star: true },
  { id: "s-designs", num: "07", label: "Designs", star: true },
  { id: "s-impact", num: "08", label: "Impact" },
  { id: "s-reflection", num: "09", label: "Reflection" }
];

/* ── 01 Overview ─────────────────────────────────────────────── */
const scale = [
  {
    n: "24.07 billion",
    k: "UPI payments, June 2026",
    v: "NPCI's count for the month. That's more than 800 million payments a day."
  },
  {
    n: "0.7 to 0.8%",
    k: "Technical decline rate",
    v: "The figure NPCI's CEO gave in 2024, down from 8 to 10% in 2016."
  },
  {
    n: "~6 million",
    k: "Declines a day, roughly",
    v: "My own arithmetic at today's volume, not an official number. Not all of them debit money, but every one is someone looking at their phone at a counter."
  }
];

/* ── 02 Problem ──────────────────────────────────────────────── */
const sources = [
  { k: "The app", v: "“Pending”. Or worse, an early “Failed” before the bank has actually replied." },
  { k: "The bank SMS", v: "“Debited ₹450.” As far as the user can tell, the money is gone." },
  { k: "Merchant", v: "“Not received.” and the queue behind you is getting longer." },
  { k: "Support", v: "“Please share your UTR number.” Most people have never heard the term." }
];

/* ── 03 Users ────────────────────────────────────────────────── */
const personas = [
  {
    name: "Ravi",
    img: "/case/upi/people/ravi.webp", w: 481, h: 980,
    tag: "Student paying for daily essentials",
    intro:
      "Ravi pays his share of rent, food and travel on UPI. His balance is thin, so a few hundred rupees stuck in limbo changes what he can do that day.",
    usage: ["Many small payments a day", "Uses UPI for essentials, not savings", "Usually paying with someone waiting"],
    failure: ["Panics the moment money is debited", "Refreshes the app again and again", "Retries within seconds"],
    need: "Proof that his money is safe, and something to do other than retry.",
    opp: "Take retry off the screen while the outcome is unknown, and show progress in its place."
  },
  {
    name: "Neha",
    img: "/case/upi/people/neha.webp", w: 485, h: 980,
    tag: "Working professional splitting shared costs",
    intro:
      "Neha splits dinners and cabs and pays bills on UPI several times a day. She's confident with apps and has very little patience for vague ones.",
    usage: ["Several payments a day", "Often time-bound: a cab, a bill, a group dinner", "Comfortable with apps, short on patience"],
    failure: ["Gets annoyed by a status that says nothing", "Can't tell whether to retry or wait", "Writes the app off if support feels like a wall"],
    need: "A clear status and a clear next step, quickly.",
    opp: "Swap “pending” for named stages and a time she can plan around."
  },
  {
    name: "Mr. Sharma",
    img: "/case/upi/people/sharma.webp", w: 485, h: 980,
    tag: "Careful parent who uses UPI for the important stuff",
    intro:
      "Mr. Sharma makes fewer, bigger payments on UPI: school fees, electricity, the gas cylinder. He knows the basics and steers clear of anything that looks risky.",
    usage: ["Few payments, but they matter", "Double-checks everything before paying", "Never opens help sections"],
    failure: ["Feels anxious and helpless", "Doesn't know whom to believe", "Won't retry without reassurance, and can't relax either"],
    need: "Plain language, real reassurance, and a person he can reach.",
    opp: "A recovery flow that asks almost nothing of him and brings support to him."
  }
];

const painQuotes = ["Just tell me if my money is safe", "I paid again because I panicked", "The app doesn’t explain anything"];
const observations = [
  "Anxiety peaks after the payment, not before it",
  "People want certainty more than speed",
  "Most hung payments sort themselves out",
  "Red error states make all of it worse"
];

/* ── 04 System reality ───────────────────────────────────────── */
const rules = [
  [
    "Since 2025, NPCI caps status checks. The first one goes out about 90 seconds after the payment, and an app gets at most three in the first two hours.",
    "The first minute and a half is uncertain by design. The screen has to hold people through it without a verdict, and without pretending it's checking every second."
  ],
  [
    "RBI's turnaround rules from 2019: a failed person-to-person UPI payment has to be reversed by T+1, a merchant payment by T+5. After that the bank owes ₹100 a day, without being asked.",
    "There is a worst case, and it has a date on it. Almost nobody standing at a counter knows that."
  ],
  [
    "Technical declines sit under 1%, and most pending payments resolve without anyone doing anything.",
    "Waiting is usually the right move. The product's job is to make waiting feel like a choice the user made."
  ],
  [
    "Every complaint needs the transaction reference (the UTR, or Ref ID).",
    "The app already has it. Support should never need to ask for it."
  ],
  [
    "The payer's bank, NPCI and the merchant's bank each hold part of the answer.",
    "The app can only report what it has been told, so it shouldn't fill the gaps with a guess."
  ]
];

const constraints = [
  { k: "Technical", items: ["Bank confirmations arrive late", "Status checks are rate-limited"] },
  { k: "Business", items: ["Every early ticket costs support time", "Promising a refund the bank controls is a legal risk"] },
  { k: "User", items: ["Uneven financial literacy", "Very high stress in the moment"] }
];

/* ── 05 Decision thinking ────────────────────────────────────── */
const ladder = [
  ["0 to 5 seconds", "We’re checking your payment", "Neutral", "Nothing, on purpose. No retry."],
  ["Up to the promised time", "Status timeline, “expected by 10:45”", "Calm, specific", "Open “What does this mean?”"],
  ["Past the promised time", "Still waiting for update", "Amber, still calm", "Turn on “Notify me” and leave"],
  ["5 minutes", "It’s taking longer than expected", "Direct", "Chat with support, already identified"],
  ["Resolved", "Payment successful / Money refunded", "Relief first", "Done, or retry once the refund has landed"],
  ["Any attempt to pay again", "Potential duplicate payment", "Firm, not blocking", "Wait and check (default), or send anyway"]
];

const decisions = [
  {
    t: "No verdict until the bank gives one",
    img: "/case/upi/verdict-1.png",
    problem:
      "An early “Failed” is the biggest trigger for panic retries. If the bank later confirms the first payment, the user has paid twice.",
    options: ["Show “Failed” after a timeout", "A bare spinner", "Say what’s happening, in words"],
    pick:
      "“We’re checking your payment. The bank hasn’t confirmed the status yet.” Your-money-is-safe sits in the subtext, and there is no retry button on the screen.",
    cost: "Someone who wants a yes or no right now gets “not yet”. A wrong “Failed” would cost them a double payment."
  },
  {
    t: "A time in place of “pending”",
    img: "/case/upi/verdict-2.png",
    problem: "“Pending” has no end, and an open-ended wait is what sends people back to the pay button.",
    options: ["Indefinite spinner", "Progress bar", "Named stages with an expected time"],
    pick:
      "Four named stages (initiated, sent to bank, awaiting confirmation, resolution expected by 10:45), so the user can see where the money is and has a time to hold the app to.",
    cost: "A deadline can slip. When it does, the product has to admit it, which is what the amber state is for."
  },
  {
    t: "Retry has to be earned",
    img: "/case/upi/verdict-3.png",
    problem: "A warning printed next to a retry button gets ignored by exactly the people who are panicking.",
    options: ["Retry button with a warning", "Hide retry entirely", "Retry only after a confirmed refund"],
    pick:
      "Retry is missing while the outcome is unknown and comes back on the refund screen, when a second payment can no longer double-charge. If someone starts a fresh payment to the same payee for the same amount, a duplicate check steps in.",
    cost: "The duplicate check warns and doesn't block. People splitting a bill send the same amount twice on purpose, and the app can't know that."
  },
  {
    t: "Support shows up on a timer",
    img: "/case/upi/verdict-4.png",
    problem:
      "If support is always one tap away, people write in at minute one about payments that would have cleared at minute two. If it's buried, the genuinely stuck ones never get help.",
    options: ["Support always visible", "Support inside the help centre", "Unlock support after a threshold"],
    pick:
      "At five minutes the screen offers Chat with Support, with the amount, payee and Ref ID already attached and the current response time (~2 mins) shown up front.",
    cost: "Someone who wants a person at minute one waits four more. Five minutes is my estimate; a real version would tune it against actual resolution times."
  },
  {
    t: "Lead with where the money is",
    img: "/case/upi/verdict-5.png",
    problem: "“Payment failed” describes the system’s mistake. The user wants to know where their ₹450 went.",
    options: [] as string[],
    pick:
      "“Money refunded”, with +₹450.00 shown against the failed original. On success, a green tick and “The money has reached the recipient” come before any receipt details.",
    cost: "“Failed” still appears, smaller, as the status of the original transaction. Removing it would make the refund harder to match against a bank statement."
  }
];

const principles = [
  "A time, never an adjective",
  "Retry only when it’s safe",
  "Support comes to the user",
  "Say where the money is"
];

const didntDesign = [
  "No promise of instant refunds",
  "No red alerts or alarm sounds",
  "No redesign of the normal success flow",
  "No hard block on paying again"
];

/* ── 06 Designs — annotated plates, files and alt text unchanged ─ */
type Plate = [number, string];
const plateGroups: { h: string; lead: string; items: Plate[] }[] = [
  {
    h: "The first few minutes",
    lead: "The app says what it knows, gives a time, and explains itself before anyone goes looking for support.",
    items: [
      [1, "Checking payment ... the first five seconds"],
      [2, "Payment status timeline"],
      [3, "Explainer bottom sheet"]
    ]
  },
  {
    h: "When the promise slips",
    lead: "The tone goes up one step, the app takes over the waiting, and at five minutes a person is brought in.",
    items: [
      [4, "Escalating ... still waiting for update"],
      [5, "Payment update notification"],
      [6, "Escalation to support"],
      [7, "Resolution ... payment successful"]
    ]
  },
  {
    h: "How it ends",
    lead: "Two endings. Both open with where the money is.",
    items: [
      [11, "Support handoff"],
      [8, "Resolution ... money refunded"]
    ]
  },
  {
    h: "Stopping the second payment",
    lead: "The only screen in the flow that interrupts the user, and it still lets them through.",
    items: [[9, "Duplicate payment guardrail"]]
  },
  {
    h: "Before the next one",
    lead: "Once it's over, the user is calm enough to take in a tip or two, so this is where the app sets expectations for next time.",
    items: [[10, "Reassurance after the incident"]]
  }
];

function Plates({ items }: { items: Plate[] }) {
  return (
    <div className="cs-plates">
      {items.map(([n, alt]) => (
        <figure className="cs-plate" key={n}>
          <img src={`/case/upi/plate-${String(n).padStart(2, "0")}.png`} alt={alt} loading="lazy" decoding="async" />
        </figure>
      ))}
    </div>
  );
}

/* ── 07 Impact ───────────────────────────────────────────────── */
const metrics = [
  ["Repeat payments to the same payee, same amount, within 10 minutes of a pending state", "The behaviour the whole flow exists to prevent", "Down"],
  ["Support contacts per pending payment, and how many land before the 5-minute mark", "Whether the explainer and the timer are doing their job", "Down"],
  ["Share of users who tap “Notify me” and leave the screen", "Whether people trust the app to do the waiting for them", "Up"],
  ["Time from first support contact to resolution", "The pre-attached Ref ID should remove a round trip", "Down"],
  ["Genuine repeat payments abandoned at the duplicate warning", "Guardrail: the warning shouldn't cost real payments", "Flat"]
];

// quotes kept word for word
const testimonials = [
  {
    quote:
      "I was about to just send it again, which would've meant paying twice. The duplicate warning stopped me. That's ₹8,000 I didn't lose.",
    name: "Rakesh Narwar",
    meta: "38 · Small-shop Owner",
    img: "/case/upi/people/rakesh.webp", w: 500, h: 642
  },
  {
    quote:
      "Usually you get 'transaction failed' and that's it. This one told me roughly when to expect the refund, so I finally stopped refreshing my bank app every two minutes.",
    name: "Neha Kumari",
    meta: "29 · Teacher",
    img: "/case/upi/people/neha-k.webp", w: 472, h: 640
  },
  {
    quote:
      "When I hit escalate it didn't feel like shouting into nothing. Felt like someone was actually on it.",
    name: "Nandini Tiwari",
    note: "(Ananya’s mom)",
    meta: "45 · Nutrition Consultant",
    img: "/case/upi/people/nandini.webp", w: 486, h: 633
  },
  {
    quote:
      "Sent it to my mom a week later and she got it straight away. If my mom understands it, it's doing something right.",
    name: "Ananya Tiwari",
    meta: "26 · Business Analyst",
    img: "/case/upi/people/ananya.webp", w: 482, h: 641
  }
];

/* ── 08 Reflection ───────────────────────────────────────────── */
const ownGoals = [
  "The explainer says “99% of these payments are cleared within 2-3 minutes”. I don't have that number. Showing a base rate is the right pattern, but the figure has to come from the payment provider's own logs, or the line goes.",
  "The refund screen says the money was “instantly credited back”. That's the kind of speed promise I said I wouldn't make. Next pass, it says when the money landed and leaves out how fast.",
  "“Expected by 10:45” is a time I picked. A real version has to tie it to the actual status-check schedule (first check around 90 seconds, three in two hours), or the promise will slip by design."
];

const stillMissing = [
  "The worst case. RBI's T+1 and T+5 deadlines, and the ₹100-a-day compensation after them, are the most reassuring facts in this whole space, and none of my screens mention them. They belong in the explainer.",
  "The merchant's side. The shopkeeper is staring at their own phone through the same wait, and this flow gives them nothing."
];

const takeaways = ["Failure states decide trust", "A time beats a reassurance", "Constraints write the copy", "Language is the interface"];

export default function UpiCaseStudy() {
  const groups = plateGroups.map((g, i) => ({ ...g, id: `g-${i + 1}` }));
  return (
    <CaseStudyLayout toc={TOC} accent={ACCENT} className={rcTheme}>
      {/* ── Hero ── */}
      <section className="cs-hero cs-hero--video">
        {/* animated gif plays itself — no decoder, no autoplay quirks */}
        <img
          className="cs-hero__video"
          src="/case/upi/cover.gif"
          alt="Payment Limbo product overview"
          loading="eager"
          fetchPriority="high"
          width={800}
          height={200}
          decoding="async"
        />
      </section>

      {/* ── Title block ── */}
      <header className="cs-title">
        <div className="cs-tags">
          <span className="cs-tag">Case Study</span>
          <span className="cs-tag">Fintech</span>
          <span className="cs-tag">Self-initiated · Live prototype</span>
        </div>
        <h1 className="cs-title__h">
          Payment Limbo: the minutes after a UPI payment hangs
        </h1>
        <p className="cs-title__lead">
          Money leaves your account, the app says pending, and nothing tells you what happens next. So people pay
          again. Payment Limbo is my design for that gap in a UPI app: what the screen says while the bank hasn&rsquo;t
          answered, when a person steps in, and how the app keeps a second payment from going out by mistake.
        </p>
        <a className="cs-cta" href={LIVE} target="_blank" rel="noopener noreferrer">
          Try it live (best on a phone) <span aria-hidden>↗</span>
        </a>
      </header>

      {/* ── Meta band ── */}
      <div className="cs-meta">
        <div className="cs-meta__col"><span className="cs-meta__k">Role</span><span className="cs-meta__v">Product Designer · Solo</span></div>
        <div className="cs-meta__col"><span className="cs-meta__k">Timeline</span><span className="cs-meta__v">7 days · 2026</span></div>
        <div className="cs-meta__col"><span className="cs-meta__k">Platform</span><span className="cs-meta__v">Mobile UPI app · Web prototype</span></div>
        <div className="cs-meta__col"><span className="cs-meta__k">Focus</span><span className="cs-meta__v">Failure states · UX writing · Trust</span></div>
      </div>

      {/* ── The case in 30 seconds ── */}
      <div className="upv-wrap"><Tldr /></div>

      {/* ── Dark mode screens ── */}
      <figure className="cs-plate cs-plate--full">
        <img src="/case/upi/dark-mode.png" alt="All screens in dark mode" loading="lazy" decoding="async" />
      </figure>

      {/* ── 00 How it started ── */}
      <section className="cs-sec cs-sec--origin" id="s-origin">
        <p className="cs-eyebrow">How it started</p>
        <h2 className="cs-h2">Ten minutes on WhatsApp</h2>
        <figure className="cs-origin-img">
          <img
            src="/case/upi/story.png"
            alt="How it started: the ten-minute WhatsApp conversation that led to this case study"
            loading="lazy"
            decoding="async"
          />
        </figure>
      </section>

      {/* ── 01 Overview ── */}
      <section className="cs-sec" id="s-overview">
        <p className="cs-eyebrow">Overview</p>
        <h2 className="cs-h2">A payment that&rsquo;s neither paid nor failed</h2>
        <p className="cs-lead">
          A tiny share of UPI payments hang: the money is debited, and for a few minutes nobody can say whether it
          arrived. At UPI&rsquo;s scale, a tiny share is a lot of people.
        </p>
        <ScaleBar />
      </section>

      {/* ── 02 The Problem ── */}
      <section className="cs-sec" id="s-problem">
        <p className="cs-eyebrow">The Problem</p>
        <h2 className="cs-h2">Pending is where people make their worst money decisions</h2>
        <p className="cs-lead">When a payment hangs, the user gets four answers from four places, and none of them agree.</p>
        <FourAnswers sources={sources} />

        <h3 className="cs-h3 upv-h3">None of those answers comes with a time, so people pay again</h3>
        <PanicLoop />

        <div className="upv-pair">
          <div className="cs-callout">
            <p className="cs-callout__label">Problem</p>
            <p className="cs-callout__quote">
              With no outcome and no timeline, retrying feels safer than waiting, and that retry is what turns a delay
              into a real loss.
            </p>
          </div>
          <div className="cs-callout upv-hmw">
            <p className="cs-callout__label">How might we</p>
            <p className="cs-callout__quote">
              &hellip; keep someone calm and still for the few minutes the bank needs to answer, and get them to a
              person when it takes longer?
            </p>
          </div>
        </div>

        <details className="upv-more upv-more--block">
          <summary>The system panics the same way (12 April 2025)</summary>
          <p>On 12 April 2025, UPI was down for close to five hours across Google Pay, PhonePe and Paytm.</p>
          <p>
            NPCI traced it to some banks flooding the &ldquo;check transaction status&rdquo; API, asking again and again
            whether payments had gone through. That&rsquo;s a person refreshing a pending screen, at the scale of a bank.
            NPCI&rsquo;s fix was a rate limit. Mine is the interface version: give people a reason to stop asking.
          </p>
        </details>
      </section>

      {/* ── 03 Users ── */}
      <section className="cs-sec" id="s-users">
        <p className="cs-eyebrow">Users</p>
        <h2 className="cs-h2">Three people, three ways of panicking</h2>
        <PeopleStrip people={personas} />
        <PersonaCards people={personas} />

        <Bubbles quotes={painQuotes} notes={observations} />
        <div className="cs-callout">
          <p className="cs-callout__label">It reads the same on public complaint boards</p>
          <p className="cs-callout__quote">
            One person paid at 12:39 AM and was still stuck on pending seven hours later. Another&rsquo;s bank showed
            success while the merchant never got the money. Both had a debit, no timeline, and nobody telling them what
            was going on.
          </p>
        </div>
      </section>

      {/* ── 04 System reality ── */}
      <section className="cs-sec" id="s-system">
        <p className="cs-eyebrow">System reality</p>
        <h2 className="cs-h2">What a UPI app is actually allowed to know</h2>
        <div className="upv-relay">
          <div className="upv-relay__fig">
            <Relay label="A hub with four branches: the payer's bank, NPCI and the merchant's bank each hold part of the answer" intensity={0.55} />
          </div>
          <div className="upv-relay__txt">
            <p className="upv-relay__big">The payer&rsquo;s bank, NPCI and the merchant&rsquo;s bank each hold part of the answer.</p>
            <p className="cs-lead">The app can only report what it has been told, so it shouldn&rsquo;t fill the gaps with a guess. And the answers arrive slower than you&rsquo;d expect:</p>
          </div>
        </div>
        <KnowTimeline />

        <details className="upv-more upv-more--block">
          <summary>Rule by rule, and what each means on screen</summary>
          <div className="cs-tablewrap">
            <table className="cs-table">
              <thead><tr><th>The rule</th><th>What it means on screen</th></tr></thead>
              <tbody>
                {rules.map(([r, m]) => (
                  <tr key={r}><td>{r}</td><td>{m}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="cs-note">
            Sources: NPCI monthly UPI statistics; NPCI circular on API usage (April 2025); RBI circular on harmonisation
            of turnaround time and customer compensation for failed transactions (September 2019).
          </p>
        </details>

        <h3 className="cs-h3 upv-h3">Constraints</h3>
        <div className="upv-con">
          {constraints.map((c, i) => (
            <div className="upv-con__c" key={c.k}>
              <p className="upv-con__n">0{i + 1}</p>
              <p className="upv-con__t">{c.k}</p>
              <ul>{c.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── 05 Core flows: the live prototype, recorded flow by flow ── */}
      <section className="cs-sec" id="s-flows">
        <p className="cs-eyebrow">Core flows</p>
        <h2 className="cs-h2">What happens on screen while the bank makes up its mind</h2>
        <p className="cs-lead">Three flows, recorded from the live prototype.</p>
        <ProtoFlow
          base="upi" tone="limbo" id="the-wait"
          title="The wait"
          lead="The first four minutes, before anyone has an answer."
          label="Screen recording of the live Payment Limbo prototype: checking the payment, the status timeline, the explainer sheet, still waiting, then a lock screen notification"
          notes={[
            { t: "No verdict until the bank gives one", d: "“Your money is safe” comes first, and nothing says failed." },
            { t: "A time in place of “pending”", d: "Each step is dated, and the last one says by 10:45 AM." },
            { t: "Answers before the question", d: "What happened, what usually happens, and what to do, one tap away." },
            { t: "It owns a missed deadline", d: "The screen turns amber, asks people not to pay again, and offers to do the watching." }
          ]}
        />
        <ProtoFlow
          base="upi" tone="limbo" id="a-person-steps-in"
          title="A person steps in"
          lead="What five minutes unlocks, through to the money arriving."
          label="Screen recording of the live Payment Limbo prototype: a notification, the five minute escalation, the handoff to a support agent, payment successful, then a quick guide for next time"
          notes={[
            { t: "Support arrives on a timer", d: "At five minutes the app offers a person. Nobody has to hunt for one." },
            { t: "No “share your transaction ID”", d: "The amount, the payee and the reference are already filled in." },
            { t: "The handoff is visible", d: "Automated review, then an agent, then the bank, each ticking off as it happens." },
            { t: "Relief, then a short lesson", d: "The money is confirmed first. The tips wait until people are calm." }
          ]}
        />
        <ProtoFlow
          base="upi" tone="limbo" id="paying-twice"
          title="Stopping the second payment"
          lead="The one screen that interrupts, and the refund that follows."
          label="Screen recording of the live Payment Limbo prototype: a warning that this was already paid, paying again asking for a second tap, choosing to wait, then the money refunded"
          notes={[
            { t: "Caught at the moment it matters", d: "Same amount, same payee, one minute ago." },
            { t: "It warns, it doesn’t block", d: "Paying again takes a second, deliberate tap. Waiting is the easy choice." },
            { t: "The money comes before the error", d: "The refund leads. The failed payment is the detail underneath." }
          ]}
        />
      </section>

      {/* ── 06 Decision thinking ── */}
      <section className="cs-sec" id="s-decisions">
        <p className="cs-eyebrow">Decision thinking</p>
        <h2 className="cs-h2">Treat the wait as a set of states, then decide what each one is allowed to say</h2>
        <p className="cs-lead">
          A hung payment is a few minutes of uncertainty the product has to carry for the user. So I mapped it as a
          timeline: each state gets its own tone and its own short list of things the user can do.
        </p>

        <h3 className="cs-h3 upv-h3">The escalation ladder</h3>
        <p className="cs-lead cs-lead--sm">The tone only goes up when the product&rsquo;s own promise slips.</p>
        <Ladder rows={ladder} />

        <h3 className="cs-h3 upv-h3">Five decisions, and what each one cost</h3>
        <DecisionCards decisions={decisions} />

        <h3 className="cs-h3 upv-h3">Principles</h3>
        <Principles items={principles} not={didntDesign} />
      </section>

      {/* ── 07 Designs ── */}
      <section className="cs-sec" id="s-designs">
        <p className="cs-eyebrow">Designs</p>
        <h2 className="cs-h2">Eleven screens, in the order the wait plays out</h2>
        <p className="cs-lead cs-lead--sm">Each plate carries its own notes, grouped by what the user is going through.</p>
        <JourneyStrip groups={groups.map((g) => ({ h: g.h, id: g.id, n: g.items.length }))} />
        {groups.map((g, i) => (
          <div className="upv-group" id={g.id} key={g.id}>
            <div className="upv-group__head">
              <span className="upv-group__i">{i + 1}</span>
              <div>
                <h3 className="cs-h3">{g.h}</h3>
                <p className="cs-lead cs-lead--sm">{g.lead}</p>
              </div>
            </div>
            <Plates items={g.items} />
          </div>
        ))}
      </section>

      {/* ── Light mode overview ── */}
      <section className="cs-sec cs-sec--light-overview">
        <figure className="cs-plate cs-plate--full">
          <img src="/case/upi/light-mode.png" alt="All screens in light mode" loading="lazy" decoding="async" />
        </figure>
      </section>

      {/* ── 08 Impact ── */}
      <section className="cs-sec" id="s-impact">
        <p className="cs-eyebrow">Impact</p>
        <h2 className="cs-h2">How I&rsquo;d know it worked</h2>
        <p className="cs-lead">
          A 7-day self-initiated project with a prototype, not a shipped feature, so there are no outcome numbers. These
          are the numbers I&rsquo;d watch, and which way each should move.
        </p>
        <MetricArrows metrics={metrics} />

        <h3 className="cs-h3 upv-h3">What people said</h3>
        <Reviews items={testimonials} />
      </section>

      {/* ── 09 Reflection ── */}
      <section className="cs-sec" id="s-reflection">
        <p className="cs-eyebrow">Reflection</p>
        <h2 className="cs-h2">What I&rsquo;d fix, and what I now believe about failure states</h2>
        <ol className="upv-beliefs">
          {takeaways.map((t, i) => <li key={t}><span>0{i + 1}</span>{t}</li>)}
        </ol>
        <p className="cs-reflect__final">
          Sometimes the most useful thing a payments app can say is &ldquo;we don&rsquo;t know yet&rdquo;, as long as it
          also says when it will.
        </p>
        <div className="upv-pair upv-pair--lists">
          <div>
            <p className="cs-eyebrow">The honest bit</p>
            <h3 className="cs-h3">Three places my own copy breaks my own rules</h3>
            <ul className="cs-bullets">{ownGoals.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div>
            <p className="cs-eyebrow">Still missing</p>
            <h3 className="cs-h3">What I&rsquo;d add next</h3>
            <ul className="cs-bullets">{stillMissing.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
