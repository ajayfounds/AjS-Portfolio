import type { Metadata } from "next";
import LoopVideo from "@/components/LoopVideo";
import { rcTheme } from "@/lib/rcFonts";
import CaseStudyLayout, { type Toc } from "@/components/CaseStudyLayout";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "CredCare — a credit app that explains the score · Ajay Srivastava",
  description:
    "A credit-recovery app for people who avoid credit apps. The score always comes with its cause and one payment to make today. Live prototype, 5+ interviews, redesigned in 2026."
};

// primary = deep trust/premium blue (payments UX), on the warm home canvas.
// 7.5:1 on the card surface, so the accent stays readable at eyebrow/label sizes.
const ACCENT = "#27418F";
const LIVE = "https://credcare-plus.vercel.app/";

// Narrative arc: overview → solution → what changed → outcomes → problem →
// users → decisions → design → impact → reflection. Show the WIN before the WORK.
const TOC: Toc[] = [
  { id: "s-overview", num: "01", label: "Overview" },
  { id: "s-solution", num: "02", label: "Solution" },
  { id: "s-outcomes", num: "03", label: "Outcomes" },
  { id: "s-problem", num: "04", label: "Real Pain Points" },
  { id: "s-users", num: "05", label: "Users" },
  { id: "s-iterations", num: "06", label: "Revisions & iterations" },
  { id: "s-approach", num: "07", label: "Decision thinking", star: true },
  { id: "s-redesign", num: "08", label: "The redesign" },
  { id: "s-design", num: "09", label: "Final designs", star: true },
  { id: "s-impact", num: "10", label: "Impact" },
  { id: "s-reflection", num: "11", label: "Reflection" }
];

/* ── Home, top to bottom (V9) ───────────────────────────────── */
const homeParts = [
  { k: "Day 12 of your plan", d: "Progress is the first thing on screen, above the number" },
  { k: "624, Fair, −16 vs Jan", d: "The score, where it sits from 300 to 900, the change and the date it updated" },
  { k: "See why it dropped", d: "One tap to the two events that explain the drop" },
  { k: "Today: ₹15,400", d: "One payment, why it matters, and Pay. Nothing else competes with it" },
  { k: "This week: 12 day streak", d: "On-time days across the week. A missed day shows as one day, not a verdict" },
  { k: "Your plan: Phase 1, 2 of 4", d: "Where they are in the recovery, and what's left in this phase" }
];

/* ── v1 → v2 ─────────────────────────────────────────────────── */
const changes = [
  { k: "The score", v1: "De-emphasised, sitting under the Trust Meter", v2: "Up front, with its band, the change since last month and a link to why it dropped" },
  { k: "Progress", v1: "Trust Meter, a consistency score of its own", v2: "Day 12 of the plan, the phase counter and this week's on-time days" },
  { k: "The cause", v1: "A paragraph at the top of the recovery plan", v2: "Its own screen: two events, the points each one cost, and Fix this" },
  { k: "Next step", v1: "Next Best Action card", v2: "Today: one payment, the reason it matters, and Pay" },
  { k: "Postponing", v1: "Do Later", v2: "Snooze in the list, Remind me later on every sheet" },
  { k: "Confirming money", v1: "Tap Pay", v2: "Hold to pay, or tap to confirm" },
  { k: "The pitch", v1: "Rebuild trust. Without shame.", v2: "A plan to fix your credit score, one payment at a time" }
];

/* ── Pain points (was an image) ─────────────────────────────── */
const pains = [
  { k: "Emotional", items: ["Fear of checking the score", "Shame from missed EMIs", "Anxiety about future loans"] },
  { k: "Cognitive", items: ["No clarity on why the score dropped", "Credit terminology feels alien", "No sense of progress"] },
  { k: "Behavioural", items: ["Avoids finance apps", "Misses reminders due to anxiety", "Recovery attempts fall apart within weeks"] }
];

/* ── Personas (were images) ─────────────────────────────────── */
const personas = [
  {
    img: "rohit", w: 502, h: 980, name: "Rohit Singh", type: "the Anxious Avoider",
    context: ["First-time credit card + small loan user", "Missed EMIs during job instability", "Credit score dropped below expectations", "Avoids checking credit apps"],
    pains: ["Fear of judgement", "Doesn't understand why score dropped", "Believes credit damage is permanent", "Avoids reminders and finance apps"],
    needs: ["Proof that checking is safe", "Simple explanations", "Reassurance that recovery is possible", "Clear next step (one at a time)"],
    quote: "I'm scared to see how bad it is"
  },
  {
    img: "neha", w: 486, h: 980, name: "Neha Sharda", type: "the Confused Struggler",
    context: ["Working professional with multiple EMIs", "Uses credit cards frequently", "Pays late sometimes, not intentionally", "Tracks money but doesn't understand credit"],
    pains: ["Doesn't know which actions matter", "Overwhelmed by multiple dues", "Confused by credit terminology", "Feels punished without clarity"],
    needs: ["Clear cause–effect explanations", "Priority-based actions", "Visibility into progress", "Non-technical language"],
    quote: "I pay most things, why is my score still bad?"
  },
  {
    img: "amit", w: 250, h: 350, name: "Amit Kumar", type: "the Cautious Rebuilder", edge: true,
    context: ["Previously defaulted on loan", "Now stable income", "Afraid to make any credit move", "Over-cautious, avoids all credit"],
    pains: ["Over-avoidance of credit", "Fear-driven decisions", "No confidence in recovery", "Unsure when they are “safe” again"],
    needs: ["Confidence signals", "Readiness indicators", "Long-term reassurance", "Clear boundaries of safety"],
    quote: "I don't want to mess up again"
  }
];

/* ── Approach ────────────────────────────────────────────────── */
// each principle, and where it shows on Home (taken from the mapping table below)
const principles = [
  { t: "Every number gets a reason", where: "“See why it dropped” sits right under the score" },
  { t: "One payment at a time", where: "Today shows a single payment, nothing else" },
  { t: "Explain, don’t judge", where: "The score reads as a band word, Fair, not a verdict" },
  { t: "Progress over perfection", where: "Your plan counts small steps: 2 of 4 done" }
];

const mapping = {
  head: ["Home section", "Rohit (Anxious)", "Neha (Confused)", "Amit (Cautious)"],
  rows: [
    ["Day of plan", "It has already started", "A fixed point to measure from", "A timeline with an end"],
    ["Score card", "A band word, Fair, not a verdict", "The −16 and when it updated", "The trend across months"],
    ["See why it dropped", "Two events, not a character flaw", "The answer to “why is it still bad?”", "What still sits on his report"],
    ["Today", "One payment, nothing else", "The most urgent due, picked for her", "Confirmation he's on track"],
    ["This week", "Proof he did something right", "Which days slipped", "Consistency he can see"],
    ["Your plan", "Small: 2 of 4", "What the next phase asks", "Phase 3: when credit is safe again"]
  ]
};

/* ── Cut and changed (was an image) ─────────────────────────── */
const cuts = [
  { t: "Cut: AI chat coach", mono: true, items: ["Considered early.", "Cut because a hallucinating model giving financial advice would break the trust the entire app is built on.", "One wrong number about EMI penalties or CIBIL rules and the product is dead. Not worth the shine."] },
  { t: "Cut: Score prediction (“you’ll be at X in 60 days”)", items: ["Either fake or terrifying. Both fail the tone test.", "The plan only says what finishing a phase can prevent: a further 15–20 point drop."] },
  { t: "Cut in the redesign: Trust Meter", mono: true, items: ["A second score sitting next to the real one.", "v2 shows progress as the day of the plan, the phase and the on-time days instead."] },
  { t: "Cut: Loan offers inside the plan", items: ["Phase 3 tells people to pause new loan applications.", "Offers live in one notification toggle, outside the plan."] }
];
const backAgain = [
  { t: "Streaks", v1: "Cut: a missed day reintroduces shame", v2: "Counts on-time days. The week shows On time, Ahead and Missed side by side, so a slip is one day in seven" },
  { t: "Score band", v1: "Cut: a red / green “danger” band", v2: "A 300–900 band with a word on it, Fair, and the change since last month. No danger label" }
];

/* ── What I deliberately did not design ─────────────────────── */
const didntDesign = [
  "No full credit report on the home screen",
  "No instant score-boost promises",
  "No loan offers inside the recovery plan",
  "No hard enquiry. Checking is always a soft one",
  "No alert banners or warning pop-ups"
];

/* ── IA (was an image) ───────────────────────────────────────── */
const ia = [
  { k: "Home", items: ["Day of plan", "Score card", "Why it dropped", "Today's payment", "This week", "Your plan"] },
  { k: "Recovery", items: ["Day 12 of 180", "Phase 1: Stop the damage", "Phase 2: Build a clean record", "Phase 3: Grow your score"] },
  { k: "Actions", items: ["My tasks: to do, completed", "Loans & cards", "Pay sheet", "Auto-pay sheet", "Dispute sheet", "Upload income proof", "All caught up"] },
  { k: "Learn", items: ["Featured guide", "Basics, Debt, Strategy, Disputes", "Latest guides", "Search"] },
  { k: "Profile", items: ["Personal information", "Privacy and security", "Data permissions", "Notifications", "Help and support"] }
];

const firstRun = ["Splash", "Your record", "Sign up", "Verify", "How we use your data", "Checking won't lower it", "Home"];
const dailyLoop = ["Home", "See why it dropped", "Recovery plan", "Phase", "Action sheet", "Hold to pay", "All caught up"];

/* ── Recovery timeline (from the plan screens) ──────────────── */
const phases = [
  { n: 1, t: "Stop the damage", days: "0–30 days", state: "Now, 2 of 4 done", tasks: ["Pay HDFC card minimum", "Set up auto-pay for SBI loan", "Pay Bajaj Finance overdue", "Read “How interest adds up”"], note: "Can stop a further 15–20 point drop" },
  { n: 2, t: "Build a clean record", days: "30–90 days", state: "Starts in 18 days", tasks: ["Get HDFC card under 30% use", "3 on-time payments in a row", "Upload income proof", "Dispute unknown Bajaj enquiry"], note: "Lenders want a few clean months in a row" },
  { n: 3, t: "Grow your score", days: "90–180 days", state: "Starts in 78 days", tasks: ["Ask HDFC for a limit increase", "Keep your oldest card open", "Pause new loan applications"], note: "Where the score starts to climb visibly" }
];

/* ── Testimonials (were images; quotes unchanged) ───────────── */
const testimonials = [
  { img: "prisha", w: 476, h: 639, name: "Prisha Raj", who: "26, Teacher", q: "First time I actually understood why my score had dropped. Nobody ever bothered to explain it before. And the plan didn't feel like homework, more like someone was in it with me." },
  { img: "rohit-sahu", w: 475, h: 643, name: "Rohit Sahu", who: "31, Engineer", q: "Hadn't touched a credit app in like eight months. Logged into this one half expecting to get lectured, and it just… didn't. So I stuck around." },
  { img: "shivii", w: 483, h: 641, name: "Shivii Rai", who: "21, Student", q: "Read a few of the Learn cards on the metro. Genuinely didn't know minimum payments were a trap until then. Nobody teaches you this stuff." }
];

/* ── Beliefs (was an image) ─────────────────────────────────── */
const beliefs = [
  "The number was never the problem. A number with no reason was. v1 hid the score behind friendly words; v2 shows it, with the two things that pulled it down and the payment due today. Once the score came with a reason, it stopped feeling like a scoreboard.",
  "In fintech the emotional design is the product, and I used to treat it as a final polish pass. Every credit app has a score, alerts and tasks. What set CredCare apart was the line on the empty state. The tone did the heavy lifting.",
  "Honestly, the personas were the least useful thing I made. The Rohit, Neha and Amit sheets look neat in a case study. What actually shaped the design was one thing I noticed: people hid the app and only opened it after paying an EMI. Next time I'll start from behaviour like that and keep personas as documentation."
];

/* ── Screens (file paths unchanged) ─────────────────────────── */
const onboarding = [
  { img: "splash", title: "Splash", cap: "Credit recovery, one step at a time" },
  { img: "onboarding", title: "A plan to fix your credit score", cap: "The pitch sits over a record: what happened, when, and what it cost" },
  { img: "signup", title: "Create your account", cap: "Says what comes next: verifying the number" },
  { img: "login", title: "Welcome back", cap: "Pick up your plan where you left it" },
  { img: "verify", title: "Verify your identity", cap: "Soft enquiry, it won’t affect your score" },
  { img: "data-use", title: "How we use your data", cap: "What we access, and what we never do" },
  { img: "safe-space", title: "Checking your score won’t lower it", cap: "Answers the fear before the first number appears" }
];

const recoveryScreens = [
  { img: "analysis", title: "Why it dropped", cap: "Two events explain the whole 84-point drop. Each one gets a Fix this." },
  { img: "recovery-plan", title: "Recovery plan", cap: "Day 12 of 180, three phases, and the payment due today on top." },
  { img: "days-0-30", title: "Phase 1: Stop the damage", cap: "0–30 days. Four tasks, two already done." },
  { img: "days-30-90", title: "Phase 2: Build a clean record", cap: "30–90 days. The last two tasks can start early." },
  { img: "days-90-180", title: "Phase 3: Grow your score", cap: "90–180 days. Locked until day 90, and says so." }
];

const actionScreens = [
  { img: "action-center", title: "Actions", cap: "My tasks and Loans & cards. The urgent one carries a 15 h left tag." },
  { img: "task-pay", title: "Pay HDFC credit card", cap: "Why paying today matters, then Hold to pay. Remind me later is always there." },
  { img: "auto-pay", title: "Set up auto-pay", cap: "A recurring worry turned into a one-time setup." },
  { img: "dispute", title: "Dispute CIBIL error", cap: "A checkbox confirms intent before a formal review starts." },
  { img: "upload-income", title: "Upload income proof", cap: "Says what it unlocks: a higher limit later." },
  { img: "all-set", title: "All caught up", cap: "Nothing else needs you today. Rewritten three times in v1 because testers read silence as neglect." }
];

const learnScreens = [
  { img: "learn", title: "Learn", cap: "" },
  { img: "card-credit-scores", title: "How credit scores actually work", cap: "" },
  { img: "card-snowball", title: "Snowball vs. avalanche", cap: "" },
  { img: "card-dispute", title: "Disputing errors on your report", cap: "" },
  { img: "card-minimum", title: "The truth about minimum payments", cap: "" }
];

const fullHome = { img: "full-home", title: "Home — full screen", cap: "Day of plan → score → why it dropped → today → this week → your plan" };
const fullLearn = [
  { img: "full-learn", title: "Learn — full screen", cap: "Featured guide, topic filters and the latest guides" },
  { img: "full-credit-scores", title: "How credit scores actually work — full screen", cap: "The four factors CIBIL weighs, and how much each counts" },
  { img: "full-minimum", title: "The truth about minimum payments — full screen", cap: "The maths trap: ₹1,00,000 at the minimum takes about 15 years" }
];

const profileScreens = [
  { img: "profile", title: "Profile", cap: "" },
  { img: "personal-info", title: "Personal information", cap: "" },
  { img: "privacy", title: "Privacy and security", cap: "" },
  { img: "data-permissions", title: "Data permissions", cap: "" },
  { img: "notifications", title: "Notifications", cap: "" },
  { img: "help-support", title: "Help and support", cap: "" }
];

type Shot = { img: string; title: string; cap: string };

function FullScreens({ items }: { items: Shot[] }) {
  return (
    <div className="cs-fulls">
      {items.map((s) => (
        <figure className="cs-full" key={s.img}>
          <div className="cs-full__frame">
            <img src={`/case/credcare/${s.img}.webp`} alt={s.title} loading="lazy" decoding="async" />
          </div>
          <figcaption>
            <span className="cs-shot__t">{s.title}</span>
            {s.cap && <span className="cs-shot__c">{s.cap}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

type Note = { title: string; cap?: string };

/* Core flow: a recording of the live prototype in the device frame, the notes
   for that part of the app beside it, and every static screen one tap away. */
function CoreFlow({ id, label, notes, children }: { id: string; label: string; notes: Note[]; children?: React.ReactNode }) {
  return (
    <>
      <div className="cc-core">
        <div className="cc-core__stage">
          <div className="cc-phone cc-phone--flow">
            <LoopVideo
              className="cc-phone__screen"
              webm={`/case/credcare/flows/${id}.webm`}
              mp4={`/case/credcare/flows/${id}.mp4`}
              poster={`/case/credcare/flows/${id}-poster.webp`}
              label={label}
            />
            <img className="cc-phone__frame" src="/case/credcare/home-frame.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          </div>
        </div>
        <ol className="cc-core__notes">
          {notes.map((n) => (
            <li key={n.title}>
              <p className="cc-core__t">{n.title}</p>
              {n.cap && <p className="cc-core__c">{n.cap}</p>}
            </li>
          ))}
        </ol>
      </div>
      {children && (
        <details className="cc-core__more">
          <summary>See every screen</summary>
          {children}
        </details>
      )}
    </>
  );
}

function ScreenGrid({ items }: { items: Shot[] }) {
  return (
    <div className="cs-grid">
      {items.map((s) => (
        <figure className="cs-shot" key={s.img}>
          <img src={`/case/credcare/${s.img}.webp`} alt={s.title} loading="lazy" decoding="async" />
          <figcaption>
            <span className="cs-shot__t">{s.title}</span>
            {s.cap && <span className="cs-shot__c">{s.cap}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Flow({ label, steps }: { label: string; steps: string[] }) {
  return (
    <div className="cc-flow">
      <p className="cc-flow__k">{label}</p>
      <ol className="cc-flow__steps">
        {steps.map((s) => <li key={s}>{s}</li>)}
      </ol>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

function Note({ title, mono, children }: { title: string; mono?: boolean; children: ReactNode }) {
  return (
    <div className="cc-note">
      <p className={mono ? "cc-note__t cc-note__t--mono" : "cc-note__t"}>{title}</p>
      {children}
    </div>
  );
}

export default function CredCareCaseStudy() {
  return (
    <CaseStudyLayout toc={TOC} accent={ACCENT} className={rcTheme}>
      <div className="cc">
        <section className="cs-hero cs-hero--video">
          {/* animated gif plays itself — no decoder, no autoplay quirks */}
          <img
            className="cs-hero__video"
            src="/case/credcare/cover.gif"
            alt="CredCare product overview"
            loading="eager"
            fetchPriority="high"
            width={800}
            height={200}
            decoding="async"
          />
        </section>

        <header className="cs-title">
          <div className="cs-tags">
            <span className="cs-tag">Case Study</span>
            <span className="cs-tag">Fintech</span>
            <span className="cs-tag">Mobile | Live prototype</span>
          </div>
          {/* Hero headline: what it IS, in ≤10 words, true. */}
          <h1 className="cs-title__h">A credit-recovery app that explains the score</h1>
          <p className="cs-title__lead">
            CredCare is a mobile credit-recovery product for the people credit apps aren’t built for: the
            ones who quietly move the app to page 3 of their phone. It shows the score, says why it dropped
            and hands over one payment to make today. A live prototype, shaped by 5+ interviews with people
            in the middle of a low-score recovery.
          </p>
          <a className="cs-cta" href={LIVE} target="_blank" rel="noopener noreferrer">
            Experience Live <span aria-hidden>↗</span>
          </a>
        </header>

        <div className="cs-meta">
          <div className="cs-meta__col"><span className="cs-meta__k">Role</span><span className="cs-meta__v">Product Designer</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Timeline</span><span className="cs-meta__v">15 days in 2025, redesigned in 2026</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Team</span><span className="cs-meta__v">Solo</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Skills</span><span className="cs-meta__v">User research, UX writing, Mobile design, Prototype</span></div>
        </div>

        {/* 01 Overview */}
        <section className="cs-sec" id="s-overview">
          <p className="cs-eyebrow">Overview</p>
          <h2 className="cs-h2">What if a credit app made people want to check it?</h2>
          <p className="cs-lead">
            Every credit app I could find treated a low score as a debt-collector problem: numbers, alerts,
            red banners, more numbers. So the users who most needed help avoided the apps entirely. I
            designed for that avoidance instead of around it.
          </p>

          <div className="cc-ps">
            <p className="cc-ps__h">The problem statement</p>
            <div className="cc-ps__box">
              <p>Users with low credit scores <b>avoid financial apps</b> because they feel shame, fear, and confusion.</p>
              <p>
                Multiple people I interviewed had already <b><u>moved their credit app to page 3 of their phone</u></b>…
                physically hiding it. The same people admitted they only ever opened credit apps after paying an
                EMI, looking for reassurance they’d done something right.
              </p>
            </div>
          </div>
        </section>

        {/* 02 Solution — the product, up high */}
        <section className="cs-sec" id="s-solution">
          <p className="cs-eyebrow">Solution</p>
          <h2 className="cs-h2">A score with a reason, and one payment to make today</h2>
          <p className="cs-lead">
            Three moves define the product. Every number arrives with its cause. Recovery is a plan of three
            phases, taken one payment at a time. And checking is safe: a soft enquiry that never lowers the
            score, said before the first number shows up.
          </p>

          <div className="cc-anatomy">
            <figure className="cs-shot cc-anatomy__shot">
              {/* a recording of the live prototype, playing inside the same device frame */}
              <div className="cc-phone">
                <LoopVideo
                  className="cc-phone__screen"
                  webm="/case/credcare/home-walkthrough.webm"
                  mp4="/case/credcare/home-walkthrough.mp4"
                  poster="/case/credcare/home-poster.webp"
                  label="Screen recording of the live CredCare prototype: home with Day 12 of your plan and score 624 Fair, see why it dropped, the week and plan, then the Recovery and Actions tabs"
                />
                <img className="cc-phone__frame" src="/case/credcare/home-frame.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
              </div>
              <figcaption>
                <span className="cs-shot__t">Home</span>
                <span className="cs-shot__c">Recorded from the live prototype. The full flow lives in the Design section.</span>
              </figcaption>
            </figure>
            <ol className="cc-anatomy__list" aria-label="Home, top to bottom">
              <li className="cc-anatomy__h">Home, top to bottom</li>
              {homeParts.map((p) => (
                <li key={p.k}>
                  <p className="cc-anatomy__k">{p.k}</p>
                  <p className="cc-anatomy__d">{p.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 04 Outcomes — real, qualitative, no fake metrics */}
        <section className="cs-sec" id="s-outcomes">
          <p className="cs-eyebrow">Outcomes</p>
          <h2 className="cs-h2">20+ testers got through the recovery flow without asking for help</h2>
          <div className="cs-impact">
            <div className="cs-impact__card cs-impact__card--accent">
              <span className="cs-impact__k">What the prototype earned</span>
              <ul className="cs-bullets cs-bullets--sm">
                <li>In usability sessions on the first version, all 20+ testers moved Home → Recovery Plan → first task without stalling or asking for clarification.</li>
                <li>The “all caught up” empty state was rewritten <strong>three times</strong> because early testers read silence as neglect. v2 says: Nothing else needs you today.</li>
                <li>Live prototype at <a href={LIVE} target="_blank" rel="noopener noreferrer">credcare-plus.vercel.app</a>.</li>
              </ul>
            </div>
            <div className="cs-impact__card">
              <span className="cs-impact__k">What I’m not claiming</span>
              <p className="cs-lead cs-lead--sm">
                No shipped-to-production metrics. No downloads, no funnel numbers. The testing above was on
                the first version; the redesign hasn’t been through the same round yet. A self-initiated
                case study with a working web prototype, framed honestly, not dressed up.
              </p>
            </div>
          </div>
        </section>

        {/* 05 The problem — key insight */}
        <section className="cs-sec" id="s-problem">
          <p className="cs-eyebrow">The Problem</p>
          <h2 className="cs-h2">Shame turns credit apps invisible</h2>
          <p className="cs-lead">
            Users with a damaged score don’t need more data. They need a reason not to close the tab.
            Existing products lead with the number the user is most afraid of, and stop there.
          </p>

          <div className="cc-board">
            <div className="cc-pains">
              {pains.map((p, i) => (
                <div key={p.k} className="cc-pain">
                  <span className="cc-pill">{String(i + 1).padStart(2, "0")}</span>
                  <div className="cc-pain__card">
                    <p className="cc-pain__h">{p.k}</p>
                    <List items={p.items} />
                  </div>
                </div>
              ))}
            </div>
            <span className="cc-pill cc-pill--wide">KEY INSIGHT</span>
            <div className="cc-key">
              <p className="cc-key__h">KEY INSIGHT</p>
              <p>Multiple people I interviewed had already moved their credit app to page 3 of their phone… physically hiding it.</p>
              <p>The same people admitted they only ever opened credit apps after paying an EMI, looking for reassurance they’d done something right. Avoidance was spatial. Checking was ceremonial.</p>
              <p className="cc-key__s">The score wasn’t a diagnostic tool for them. It was a scoreboard for shame… so I designed for the ceremony: open the app after paying, and the first line says which day of the plan you’re on, before the number.</p>
            </div>
          </div>
        </section>

        {/* 06 Users — 3 personas */}
        <section className="cs-sec" id="s-users">
          <p className="cs-eyebrow">Users</p>
          <h2 className="cs-h2">Three ways people get stuck</h2>
          <div className="cc-people">
            {personas.map((p) => (
              <article key={p.name} className="cc-p">
                <div className="cc-p__head">
                  <img className="cc-p__photo" src={`/case/credcare/people/${p.img}.webp`} alt={`${p.name}, ${p.type}`} width={p.w} height={p.h} loading="lazy" decoding="async" />
                  <div className="cc-p__id">
                    <p className="cc-p__type">
                      {p.type}
                      {p.edge && <span className="cc-p__edge">Edge persona</span>}
                    </p>
                    <h3 className="cc-p__name">{p.name}</h3>
                    <p className="cc-p__quote">&ldquo;{p.quote}&rdquo;</p>
                  </div>
                </div>
                <div className="cc-p__cols">
                  <div><p className="cc-p__k">Context</p><List items={p.context} /></div>
                  <div><p className="cc-p__k">Pain points</p><List items={p.pains} /></div>
                  <div><p className="cc-p__k">Needs</p><List items={p.needs} /></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 08 Revisions & iterations — the v1 draft, and the iteration board to come */}
        <section className="cs-sec" id="s-iterations">
          <p className="cs-eyebrow">Revisions &amp; iterations</p>
          <h2 className="cs-h2">Where it started, and how it changed</h2>

          <h3 className="cs-h3">Draft v1 wireframes</h3>
          <p className="cs-lead cs-lead--sm">
            Low-fi first, so tone problems surfaced before layout did. These are from the first version.
          </p>
          <figure className="cs-wide">
            <img src="/case/credcare/wireframes.webp" alt="Hand-drawn low-fidelity wireframes for CredCare" loading="lazy" decoding="async" />
          </figure>

          <h3 className="cs-h3">Version 1: draft and rejected UI screens</h3>
          <figure className="cs-wide">
            <img src="/case/credcare/revisions.png" alt="Version 1 CredCare screens, drafted and later rejected: onboarding, data consent, home with the credit score and trust meter, recovery plan, the 0-30 days plan, action center, the pay sheet, and learn" width={3892} height={3702} style={{ aspectRatio: "3892 / 3702", height: "auto" }} loading="lazy" decoding="async" />
          </figure>
        </section>

        {/* 07 Decision thinking — HMW, principles, mapping, cut features */}
        <section className="cs-sec" id="s-approach">
          <p className="cs-eyebrow">Decision thinking</p>
          <h2 className="cs-h2">Make the number fixable the moment it’s seen</h2>

          {/* the question, narrowed: broad framing first, the one I designed for second */}
          <div className="cc-hmw">
            <div className="cc-hmw__step cc-hmw__step--broad">
              <p className="cc-hmw__k">How might we, broad</p>
              <p className="cc-hmw__q">How might we design a credit product for people who <em>avoid</em> credit products?</p>
            </div>
            <p className="cc-hmw__arrow" aria-hidden="true"><span />narrowed to<span /></p>
            <div className="cc-hmw__step cc-hmw__step--narrow">
              <p className="cc-hmw__k">How might we, narrow</p>
              <p className="cc-hmw__q">How might the score always arrive with <em>its cause and the next payment</em>, so seeing it feels fixable?</p>
            </div>
          </div>

          <h3 className="cs-h3">The four principles I prioritised</h3>
          <ol className="cc-princ">
            {principles.map((p, i) => (
              <li key={p.t} className="cc-princ__card">
                <span className="cc-princ__n" aria-hidden="true">{i + 1}</span>
                <p className="cc-princ__t">{p.t}</p>
                <p className="cc-princ__w"><span>On Home</span>{p.where}</p>
              </li>
            ))}
          </ol>

          <h3 className="cs-h3">Persona → Home content mapping</h3>
          <p className="cs-lead cs-lead--sm">
            One Home for everyone. Same six sections, three different reads.
          </p>
          <div className="cs-tablewrap">
            <table className="cs-table">
              <thead><tr>{mapping.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {mapping.rows.map((r) => (
                  <tr key={r[0]}>{r.map((c, i) => i === 0 ? <td key={i}><strong>{c}</strong></td> : <td key={i} data-k={mapping.head[i]}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="cs-h3">Features I considered and cut</h3>
          <div className="cc-dots">
            <div className="cc-notes">
              {cuts.map((c) => (
                <Note key={c.t} title={c.t} mono={c.mono}><List items={c.items} /></Note>
              ))}
            </div>
          </div>

          <h3 className="cs-h3">Cut in v1, back in v2, on different terms</h3>
          <div className="cc-back">
            {backAgain.map((b) => (
              <div key={b.t} className="cc-back__card">
                <p className="cc-back__t">{b.t}</p>
                <p className="cc-back__v1"><span>v1</span>{b.v1}</p>
                <p className="cc-back__v2"><span>v2</span>{b.v2}</p>
              </div>
            ))}
          </div>

          <div className="cs-callout" style={{ marginTop: "1.6rem" }}>
            <p className="cs-callout__label">What I deliberately did NOT design</p>
            <ul className="cs-bullets cs-bullets--x">{didntDesign.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className="cs-note">( Because these increase stress, mistrust, and drop-off )</p>
          </div>
        </section>

        {/* 03 The redesign */}
        <section className="cs-sec" id="s-redesign">
          <p className="cs-eyebrow">The redesign</p>
          <h2 className="cs-h2">v1 hid the score. v2 shows it, and never alone</h2>
          <p className="cs-lead">
            The first version protected people from the number. The redesign keeps the tone and stops
            hiding: the score is on screen, but it always comes with what caused it and what to pay next.
          </p>
          <div className="cc-vs" role="table" aria-label="What changed from v1 to v2">
            <div className="cc-vs__row cc-vs__row--head" role="row">
              <span role="columnheader" />
              <span role="columnheader">v1</span>
              <span role="columnheader">v2 (final)</span>
            </div>
            {changes.map((c) => (
              <div key={c.k} className="cc-vs__row" role="row">
                <span className="cc-vs__k" role="rowheader">{c.k}</span>
                <span className="cc-vs__v1" role="cell">{c.v1}</span>
                <span className="cc-vs__v2" role="cell">{c.v2}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 09 Final designs — the whole flow, screens grouped by role */}
        <section className="cs-sec" id="s-design">
          <p className="cs-eyebrow">Final designs</p>
          <h2 className="cs-h2">The whole flow, and one honest reason per section</h2>

          <h3 className="cs-h3">Information architecture</h3>
          <div className="cc-ia">
            <p className="cc-ia__root">CredCare App</p>
            <div className="cc-ia__cols">
              {ia.map((c) => (
                <div key={c.k} className="cc-ia__col">
                  <p className="cc-ia__k">{c.k}</p>
                  <ul>{c.items.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
          <div className="cc-flows">
            <Flow label="First run" steps={firstRun} />
            <Flow label="The daily loop" steps={dailyLoop} />
          </div>

          <h3 className="cs-h3">Onboarding &amp; trust setup</h3>
          <p className="cs-lead cs-lead--sm">
            Every screen introduces one thing. The fear that checking lowers your score gets answered twice
            (on verify, and on its own screen) before the first number appears.
          </p>
          <CoreFlow
            id="onboarding"
            label="Screen recording of the live CredCare prototype: the splash, the pitch over a record, a look at sign in, Checking your score won't lower it, How we use your data, then Create your account"
            notes={onboarding.map(({ title, cap }) => ({ title, cap }))}
          >
            <ScreenGrid items={onboarding} />
          </CoreFlow>

          <h3 className="cs-h3">Home</h3>
          <p className="cs-lead cs-lead--sm">
            The single most re-designed screen. The day of the plan comes first, the score never appears
            without its reason, and only one payment asks for attention.
          </p>
          <CoreFlow
            id="home"
            label="Screen recording of the live CredCare prototype: scrolling through home, the HDFC card lifting on hover, Pay, hold to pay, the card flipping to Paid, the receipt, and home showing the payment made"
            notes={[
              { title: "Home", cap: "Day of plan, score with its band, and today’s one payment." },
              { title: fullHome.title, cap: fullHome.cap },
              { title: "Pay HDFC credit card", cap: actionScreens[1].cap }
            ]}
          >
          <div className="cs-duo">
            <figure className="cs-shot">
              <img src="/case/credcare/home.webp" alt="Home" loading="lazy" decoding="async" />
              <figcaption>
                <span className="cs-shot__t">Home</span>
                <span className="cs-shot__c">Day of plan, score with its band, and today’s one payment.</span>
              </figcaption>
            </figure>
            <figure className="cs-full">
              <div className="cs-full__frame">
                <img src={`/case/credcare/${fullHome.img}.webp`} alt={fullHome.title} loading="lazy" decoding="async" />
              </div>
              <figcaption>
                <span className="cs-shot__t">{fullHome.title}</span>
                <span className="cs-shot__c">{fullHome.cap}</span>
              </figcaption>
            </figure>
          </div>
          </CoreFlow>

          <h3 className="cs-h3">Recovery</h3>
          <p className="cs-lead cs-lead--sm">
            The drop gets explained before anything is asked of the user. Then a staged plan instead of a
            wall of numbers; the user always knows which phase they’re in.
          </p>
          <div className="cc-drop" aria-label="The 84-point drop, explained">
            <div className="cc-drop__bar">
              <span className="cc-drop__seg cc-drop__seg--a" style={{ flex: 37 }}>−37</span>
              <span className="cc-drop__seg cc-drop__seg--b" style={{ flex: 47 }}>−47</span>
            </div>
            <div className="cc-drop__legend">
              <p><b>Missed EMI</b> Bajaj Finance, 14 Dec, paid but still on the report</p>
              <p><b>High utilisation</b> HDFC Regalia at 82% (healthy is under 30%)</p>
              <p className="cc-drop__sum">= the whole 84-point drop, in two events</p>
            </div>
          </div>
          <ol className="cc-phases">
            {phases.map((p) => (
              <li key={p.n} className={p.n === 1 ? "cc-phase cc-phase--now" : "cc-phase"}>
                <p className="cc-phase__days">{p.days}</p>
                <p className="cc-phase__t">Phase {p.n}: {p.t}</p>
                <p className="cc-phase__s">{p.state}</p>
                <p className="cc-phase__n">{p.note}</p>
              </li>
            ))}
          </ol>
          <CoreFlow
            id="recovery"
            label="Screen recording of the live CredCare prototype: the recovery plan, moving between the three phases, then Phase 1 and its action plan"
            notes={recoveryScreens.map(({ title, cap }) => ({ title, cap }))}
          >
            <ScreenGrid items={recoveryScreens} />
          </CoreFlow>

          <h3 className="cs-h3">Actions</h3>
          <p className="cs-lead cs-lead--sm">
            Prioritised, one action at a time. Money moves on a hold, not a tap, and “Remind me later” sits
            under every sheet instead of hiding.
          </p>
          <CoreFlow
            id="actions"
            label="Screen recording of the live CredCare prototype: Actions, paying the HDFC card with a hold, the card flipping to Paid and the receipt, then Set up auto-pay, Dispute CIBIL error, Upload income proof and Loans and cards"
            notes={actionScreens.map(({ title, cap }) => ({ title, cap }))}
          >
            <ScreenGrid items={actionScreens} />
          </CoreFlow>

          <h3 className="cs-h3">Learn &amp; guides</h3>
          <p className="cs-lead cs-lead--sm">
            Metro-length reads in plain language. Guides are named for the question the user has, not the
            concept.
          </p>
          <CoreFlow
            id="learn"
            label="Screen recording of the live CredCare prototype: Learn, filtering guides by topic, then reading The truth about minimum payments"
            notes={[...learnScreens.map(({ title, cap }) => ({ title, cap })), ...fullLearn.slice(1).map(({ title, cap }) => ({ title: title.replace(/ — full screen$/, ""), cap }))].filter((n, i, a) => a.findIndex((m) => m.title === n.title) === i).map((n) => ({ title: n.title, cap: n.cap || (fullLearn.find((f) => f.title.startsWith(n.title))?.cap ?? "") }))}
          >
            <ScreenGrid items={learnScreens} />
            <FullScreens items={fullLearn} />
          </CoreFlow>

          <h3 className="cs-h3">Profile &amp; controls</h3>
          <p className="cs-lead cs-lead--sm">
            Data permissions can be switched off at any time, and the data can be downloaded or deleted
            from the same screen.
          </p>
          <CoreFlow
            id="profile"
            label="Screen recording of the live CredCare prototype: Profile, Data permissions with SMS parsing switched on, Notifications, then Privacy and security"
            notes={profileScreens.map(({ title, cap }) => ({ title, cap }))}
          >
            <ScreenGrid items={profileScreens} />
          </CoreFlow>
        </section>

        {/* 09 Impact — testimonials + final outcome */}
        <section className="cs-sec" id="s-impact">
          <p className="cs-eyebrow">Impact</p>
          <h3 className="cs-h3">What users said</h3>
          <div className="cc-quotes">
            {testimonials.map((t) => (
              <figure key={t.name} className="cc-quote">
                <img src={`/case/credcare/people/${t.img}.webp`} alt={t.name} width={t.w} height={t.h} loading="lazy" decoding="async" />
                <div className="cc-quote__body">
                  <blockquote>{t.q}</blockquote>
                  <figcaption>
                    <span className="cc-quote__n">{t.name}</span>
                    <span className="cc-quote__w">{t.who}</span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>

          <div className="cs-reflect">
            <div className="cs-reflect__takeaways">
              <span className="cs-principle">Final outcome</span>
            </div>
            <blockquote className="cs-reflect__final">
              CredCare turns a credit score from a verdict into a record you can fix: why it dropped, what to
              pay today, and how far along the plan you are.
            </blockquote>
          </div>
        </section>

        {/* 10 Reflection */}
        <section className="cs-sec" id="s-reflection">
          <p className="cs-eyebrow">Reflection</p>
          <h2 className="cs-h2">What I got wrong, twice</h2>

          <div className="cs-callout" style={{ marginTop: "1rem" }}>
            <p className="cs-callout__label">The honest bit</p>
            <p className="cs-callout__quote">
              My first draft looked like a bank app. Correct, compliant and cold. Testers called it “another
              CIBIL clone”, and honestly, they had a point. So I binned it and started again from the tone,
              not the feature list.
            </p>
            <p className="cs-callout__quote cc-honest2">
              Then I went too far the other way. v1 hid the score so well that it never answered the one
              thing people opened the app to find out: why did my score drop? In the redesign the number is
              back, with a link to why it dropped and one payment that fixes part of it.
            </p>
          </div>

          <h3 className="cs-h3">Three things I believe now</h3>
          <div className="cc-dots">
            <div className="cc-stickies">
              {beliefs.map((b) => (
                <div key={b.slice(0, 20)} className="cc-sticky">
                  <p>{b}</p>
                  <p className="cc-sticky__by">Ajay #</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </CaseStudyLayout>
  );
}
