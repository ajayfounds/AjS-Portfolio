import type { Metadata } from "next";
import { Inter, Libre_Baskerville, IBM_Plex_Mono } from "next/font/google";
import { rcTheme } from "@/lib/rcFonts";
import CaseStudyLayout, { type Toc } from "@/components/CaseStudyLayout";
import InViewOnce from "@/components/InViewOnce";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "PhonePe AutoPay — knowing what you agreed to, and stopping it for real · Ajay Srivastava",
  description:
    "Independent concept. A UPI AutoPay runs on two records with two owners: the bank's mandate and the merchant's plan. Seven screens that act on the first and stay honest about the second."
};

// Colours come from the Figma file: ink on a white page, blue for references,
// the app's purple only where the redesign acts. Type follows
// rachelchen.tech/projects/openai: Libre Baskerville heads, a plain grotesk for
// reading (that site uses TWK Lausanne, a paid Weltkern face; Inter stands in,
// loaded into the old --font-figtree slot so every rule follows), IBM Plex Mono
// for references and claim tags.
const figtree = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-figtree", display: "swap" });
const apSerif = Libre_Baskerville({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-ap-serif", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex", display: "swap" });

const ACCENT = "#24407a";

const TOC: Toc[] = [
  { id: "s-overview", num: "01", label: "Overview" },
  { id: "s-now", num: "02", label: "Still a problem?" },
  { id: "s-evidence", num: "03", label: "Evidence" },
  { id: "s-journey", num: "04", label: "Journey today" },
  { id: "s-root", num: "05", label: "Root cause" },
  { id: "s-flow", num: "06", label: "Concept and flow" },
  { id: "s-decisions", num: "07", label: "Decisions", star: true },
  { id: "s-before-after", num: "08", label: "Before and after" },
  { id: "s-screens", num: "09", label: "Final screens", star: true },
  { id: "s-impact", num: "10", label: "Measuring impact" },
  { id: "s-next", num: "11", label: "Risks and next" }
];

/* ---------- claim tags: the file's own legend ---------- */

type Kind = "fact" | "rep" | "asm" | "hyp";
const KIND_LABEL: Record<Kind, string> = { fact: "Fact", rep: "Reported", asm: "Assumption", hyp: "Hypothesis" };
const FACT = new Set(["E1", "E2", "E3", "E10", "E11", "E12"]);

function Tag({ k, children }: { k: Kind; children: ReactNode }) {
  return <span className={`ap-tag ap-tag--${k}`}>{children}</span>;
}
// evidence ids carry their own type: published rules are filled, reports are outlined
function Ev({ ids }: { ids: string }) {
  return (
    <span className="ap-tags">
      {ids.split(",").map((s) => s.trim()).map((id) => (
        <span key={id} className={`ap-tag ap-tag--${FACT.has(id) ? "fact" : "rep"}`} title={FACT.has(id) ? "Fact" : "Reported"}>Evidence {id.slice(1)}</span>
      ))}
    </span>
  );
}
function More({ label = "More context", children }: { label?: string; children: ReactNode }) {
  return (
    <details className="ap-more">
      <summary>{label}</summary>
      <div className="ap-more__body">{children}</div>
    </details>
  );
}

/* ---------- icons, one set, 18px, 1.5 stroke ---------- */
const I = {
  alert: <><circle cx="12" cy="12" r="9" /><path d="M12 8v4.5M12 16h.01" /></>,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  ext: <><path d="M14 5h5v5M19 5l-8 8" /><path d="M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" /></>,
  dash: <circle cx="12" cy="12" r="8" strokeDasharray="3 3" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />
};
function Icon({ d }: { d: ReactNode }) {
  return (
    <svg className="ap-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
  );
}

/* ---------- content ---------- */

const jobs = [
  { icon: I.alert, t: "Work out what they agreed to", d: "A ₹1 trial, then ₹699 the same day", ev: "E7" },
  { icon: I.lock, t: "Pick which thing to stop", d: "Payments sit with the bank. The plan sits with the merchant", ev: "E10" },
  { icon: I.ext, t: "Find where to change it", d: "Only in the app that created it", ev: "E3, E4" },
  { icon: I.dash, t: "Read what happened", d: "Cancelled says nothing about the plan", ev: "E10" }
];

const status = [
  {
    tone: "fixed", n: 3, k: "Fixed", sub: "In every major app today",
    items: [
      { t: "Cancel or pause with the PIN", ev: "E11" },
      { t: "A notice 24 hours before each debit", ev: "E1" },
      { t: "PhonePe tells the merchant about a revoke", ev: "E11" }
    ]
  },
  {
    tone: "prog", n: 3, k: "In progress", sub: "Announced, not confirmed live",
    items: [
      { t: "One app showing every mandate", ev: "E3, E4" },
      { t: "Moving a mandate to another app", ev: "E5" },
      { t: "Total cost shown before consent", ev: "E13" }
    ]
  },
  {
    tone: "open", n: 4, k: "Not fixed", sub: "What this study works on",
    items: [
      { t: "Trial terms at approval", ev: "E7, E8" },
      { t: "The plan still runs after a revoke", ev: "E10" },
      { t: "Bank-confirmed vs merchant-only result", hyp: true },
      { t: "A receipt linked to its AutoPay", hyp: true }
    ]
  }
];

const evidence = [
  { id: "E1", t: "24-hour notice before every debit, with merchant, amount, date and reference. People can withdraw a mandate any time", src: "RBI E-mandate Framework, 21 Apr 2026" },
  { id: "E2", t: "No PIN up to ₹15,000, or ₹1 lakh for SIPs, insurance and card bills", src: "RBI, Jun 2022 and Dec 2023" },
  { id: "E3", t: "Every app to show all mandates and let people move one, by 31 Dec 2025", src: "NPCI OC-223, 7 Oct 2025, via a summary" },
  { id: "E10", t: "Revoking stops future debits. It doesn't cancel the merchant's plan or refund anything", src: "Cashfree guide to cancelling AutoPay" },
  { id: "E11", t: "Google Pay cancels from the notice. PhonePe tells the merchant about a revoke", src: "Google Pay Help; PhonePe developer docs" },
  { id: "E12", t: "At least one processor can't create a mandate without a first charge", src: "Adyen developer docs" },
  { id: "E4", t: "The view across apps was still being built in June 2026", src: "Economic Times via Angel One, 23 Jun 2026" },
  { id: "E5", t: "Moving mandates between apps still described as planned", src: "Newsbytes, 31 Aug 2026" },
  { id: "E6", t: "RBI asks NPCI to look into wrong debits and people unable to cancel", src: "Mint via Hindustan Times, 20 Feb 2026" },
  { id: "E7", t: "A ₹1 trial on 28 Sep 2026, then ₹699 debited the same day", src: "Complaint on Sikayetvar" },
  { id: "E8", t: "A cheap trial became a ₹599 debit; the refund dragged on for weeks", src: "Moneylife, reader case" },
  { id: "E9", t: "Many people think uninstalling the merchant's app cancels the subscription", src: "Outlook Money; Razorpay blog" },
  { id: "E13", t: "Clearer disclosure of frequency, duration and total expected before consent", src: "Angel One, 24 Dec 2025" },
  { id: "E14", t: "About 1.6 bn e-mandate debits at the top ten banks in May 2026, up from 577 mn", src: "Economic Times via Angel One" },
  { id: "E15", t: "A closed bank account left mandates registered, with no PIN to stop them", src: "One case in my notes; source to re-attach" }
];

const gaps = [
  { q: "Can another app change a mandate?", d: "The circular said December 2025. Reports from June and August 2026 say it's still coming, so the screens follow the redirect and treat moving as a later version.", ev: "E3, E4, E5" },
  { q: "What counts as a free trial?", d: "No rule defines a trial that starts with a ₹1 or ₹2 debit. The approval screen is the only place the terms can be made plain.", ev: "E7, E12" },
  { q: "Why no reminder before a trial converts?", d: "The 24-hour notice comes before every debit. Nothing asks for one before a trial turns into a paid plan, which is when people get caught.", ev: "E1, E7" },
  { q: "What if there's no PIN to give?", d: "Withdrawing needs authentication. With the linked account closed there's nothing to authenticate with, and I found no rule for that case.", ev: "E1, E15" }
];

type Step = { n: number; t: string; d: string; ev?: string; hyp?: boolean; f?: string; ft?: string; money?: string };
const steps: Step[] = [
  { n: 1, t: "Starts a ₹2 trial", d: "In the Youtube app, picks UPI AutoPay", ev: "E7, E12", money: "₹2" },
  { n: 2, t: "Approves with the PIN", d: "Sees Youtube's company name and up to ₹699, monthly", hyp: true, f: "Fail 1", ft: "The cap reads like the price. The start date of the ₹699 isn't the first thing on screen" },
  { n: 3, t: "Deletes the Youtube app", d: "Decides the shows aren't worth it", ev: "E9", f: "Fail 2", ft: "Thinks the payments stop. The mandate sits with the bank and stays active" },
  { n: 4, t: "Bank SMS, a day before", d: "Lands among OTPs and offers. Read? Unknown", ev: "E1" },
  { n: 5, t: "₹699 goes out", d: "Finds the debit, taps Report a problem", hyp: true, f: "Fail 3", ft: "The receipt doesn't link to the AutoPay, so a dispute is the only way forward", money: "₹699" },
  { n: 6, t: "Revokes the AutoPay", d: "Enters the PIN, sees AutoPay cancelled", ev: "E10", f: "Fail 4", ft: "Nothing says the plan may still be running, or that Youtube can bill another way", money: "₹699 next month?" }
];

const whys = [
  { q: "Why was ₹699 taken?", a: "The mandate was still active at the bank" },
  { q: "Why was it active?", a: "Deleting Youtube's app felt like cancelling", ev: "E9" },
  { q: "Why did they think so?", a: "Nothing at approval said where the permission is held" },
  { q: "Why didn't it say?", a: "The app shows a mandate as a status on its own list, as if the app owned it" },
  { q: "Why does it work that way?", a: "The app shows what it can confirm. It can't see the plan, so the plan drops out of the design" }
];

const principles = [
  { icon: I.lock, t: "Name the record", d: "Payments or plan" },
  { icon: I.alert, t: "Consequence first", d: "On the option, before the pick" },
  { icon: I.check, t: "Done means bank-confirmed", d: "Nothing else counts" },
  { icon: I.ext, t: "Can't act? Hand over", d: "Who can, and the reference" }
];

type Decision = { id: string; s: string; anchor: string; t: string; plus: string; biz: string; cost: string; full: string; fullPlus: string; fullBiz: string; fullCost: string; ev?: string; hyp?: boolean; fact?: boolean };
const decisions: Decision[] = [
  {
    id: "Decision 1", s: "Screen 1", anchor: "screen-1", t: "Lead with the first full charge and its date",
    plus: "Knows the deal before the PIN", biz: "Fewer 'never agreed' disputes", cost: "Some trials convert less",
    full: "Lead the approval with the first full charge and its date. State the ₹2 setup charge and what a year costs. Put the cap last.",
    fullPlus: "They see what they're agreeing to before the PIN, which is where the trial complaints (evidence 7 and 8) went wrong.",
    fullBiz: "Fewer 'I never agreed to this' disputes, and in line with the disclosure NPCI is reportedly working towards.",
    fullCost: "Some trials may convert less, and merchants may object.", ev: "E13"
  },
  {
    id: "Decision 2", s: "Screen 2", anchor: "screen-2", t: "Sort by next debit, lock SIPs and EMIs",
    plus: "Next debit sits on top", biz: "One place to check first", cost: "A big SIP beside a small plan",
    full: "Sort by next debit. Flag trials about to convert. Lock SIPs, insurance and EMIs.",
    fullPlus: "The next money to leave is at the top.",
    fullBiz: "One place to check before a debit surprises anyone.",
    fullCost: "A ₹25,000 SIP sits next to a ₹149 plan. The guardrail below watches for accidental stops.", hyp: true
  },
  {
    id: "Decision 3", s: "Screen 3", anchor: "screen-3", t: "Named outcomes in place of one Cancel",
    plus: "Picks what they mean", biz: "Clear of CCPA's subscription trap", cost: "One more decision",
    full: "Replace Cancel with named outcomes, each with its consequence, none styled as the default.",
    fullPlus: "They choose what they actually mean.",
    fullBiz: "Stays clear of the subscription trap in India's dark-pattern guidelines (CCPA, 2023).",
    fullCost: "One more decision before stopping.", fact: true
  },
  {
    id: "Decision 4", s: "Screen 4", anchor: "screen-4", t: "Two lines: bank confirmed, merchant unknown",
    plus: "Knows the plan may still run", biz: "Stops owning the merchant's side", cost: "Admits an unfinished job",
    full: "Show what the bank confirmed and what only the merchant can confirm as two separate lines.",
    fullPlus: "They know the plan may still be running.",
    fullBiz: "The app stops taking blame for the merchant's side.",
    fullCost: "Admits the app can't finish the job on its own.", ev: "E10"
  },
  {
    id: "Decision 5", s: "Screen 5", anchor: "screen-5", t: "Closed account: who to call, which reference",
    plus: "A way out where there was none", biz: "One reusable component", cost: "Doesn't fix the problem",
    full: "For a closed account, say who can help and hand over the mandate reference.",
    fullPlus: "There's a way out where today there's none.",
    fullBiz: "One reusable component.",
    fullCost: "Doesn't solve the problem itself."
  },
  {
    id: "Decision 6", s: "Screens 6 and 6b", anchor: "screen-6", t: "Other app: open it, then ask what happened",
    plus: "Knows where to go and why", biz: "Works under today's rules", cost: "Still an app switch",
    full: "For a mandate made in another app, say why it can't be changed here, open that app at the right place, offer the bank as a fallback, and ask what happened on return.",
    fullPlus: "They know where to go and why, and the app never claims a result it didn't see.",
    fullBiz: "Works under today's rules (evidence 4) and switches to moving when that ships (evidence 5).",
    fullCost: "Still a trip to another app. Depends on NPCI's view across apps to show the mandate at all.", ev: "E4, E5"
  },
  {
    id: "Decision 7", s: "Screen 7", anchor: "screen-7", t: "Link each debit to its AutoPay",
    plus: "One tap from debit to stop", biz: "Fewer disputes that fail", cost: "Almost nothing",
    full: "Link each debit to its AutoPay and show both reminders that went out.",
    fullPlus: "From 'what's this?' to stopping it in one tap.",
    fullBiz: "A dispute that can't succeed is the most expensive route for everyone.",
    fullCost: "Very little. The data is already linked.", hyp: true
  }
];

const screens = [
  { id: "1", h: 2760, t: "Approve AutoPay", alt: "Approve AutoPay for Youtube. A free 30-day trial: ₹2 today, then ₹699 every month from 12 December 2026. Rows for the charge, first full charge, a year of this (₹8,388), the cap and the reminders, a note on where the permission lives, and Approve with UPI PIN.", note: "D1 · Approve. The usual approval screen leads with the cap, and people read Max ₹699 as the price of the trial. Here the first full charge and its date come first, with the ₹2 setup charge and the yearly cost.", nh: "Decision 1: Approve", nev: "E7, E8, E12, E13", nq: undefined, np: ["Most approval screens lead with the cap, so people read Max ₹699 as the price of the trial. I put the first full charge and its date first instead. The ₹2 setup charge is there because most trials can't start at zero, and the yearly cost is there because NPCI is reportedly moving towards showing the total before you agree.", "The line about where the permission lives is for the most common wrong fix in the complaints: deleting the merchant's app."] },
  { id: "2", h: 3420, t: "AutoPay list", alt: "AutoPay list, Upcoming tab. ₹37,578 due over the next 30 days across 5 payments. Grouped as Trial ending soon (Youtube), Due this week (Groww SIP), Later and Needs your bank (SBI Life, Wise loan EMI, Astrotalk managed in GooglePay, Spotify with its linked account closed).", note: "D2 · List. Sorted by the next debit, with trials about to convert on top. SIPs, insurance and loan EMIs carry a lock so nobody stops one by accident.", nh: "Decision 2: List", nev: "E2, E3, E4", nq: undefined, np: ["The list is sorted by the next debit, so trials about to turn paid sit on top. SIPs, insurance and loan EMIs get a lock so nobody stops one by accident, and the rollout's guardrail watches exactly those stops.", "AstroTalk only shows up here once NPCI's view across apps is live, and reports in mid-2026 still called that coming. Spotify isn't counted in the total because its account can't be charged."] },
  { id: "3", h: 3000, t: "Stop sheet", alt: "Stop paying Youtube? sheet. Payments: active, held by your bank. Youtube plan: we can't see it, held by Youtube. Options: Stop the payments, Stop and cancel with Youtube, Stop when the trial ends (for trials), Pause for now. Button: Stop payments with UPI PIN.", note: "D3 · Stop sheet. A single Cancel button covered two different actions. Each option now says what it does before anyone picks it, and none is styled as the default.", nh: "Decision 3: Stop sheet", nev: "E10, E7", nq: "Question 2", np: ["One Cancel button used to cover two different things. Now each option tells you what it does before you pick it, and none of them looks like the default.", "Your plan may keep running, because revoking a mandate doesn't end it and the app can't see Youtube's side. Stop when the trial ends needs a scheduler, so it stays off until it can't fail without anyone noticing."] },
  { id: "4", h: 2760, t: "Payments stopped", alt: "Payments stopped. Done: Youtube can no longer charge this account, stopped 14 Nov 8:12 pm, confirmed with your bank. Still to do: your Youtube plan may still be running. Open Youtube, or I've already cancelled with Youtube. A note that stopping doesn't refund past payments.", note: "D4 · Status. Today the flow ends at AutoPay cancelled. This screen splits the result into what the bank confirmed and what only Youtube can confirm.", nh: "Decision 4: Status", nev: "E10", nq: undefined, np: ["Today the flow just ends at AutoPay cancelled. This screen splits that into what the bank confirmed and what only Youtube can confirm.", "I've cancelled it already is saved as something you told us, with a date, so later the AutoPay can say you told us you did this on 14 Nov. It's never shown as checked."] },
  { id: "5", h: 2580, t: "Closed account", alt: "Spotify AutoPay. We can't change this AutoPay: the linked Airtel Payments Bank account is closed, so there's no UPI PIN to authorise a change. What you can do: Airtel Payments Bank can stop it with the reference shown, with a copy button and a contact button.", note: "D5 · Closed account. The app can't fix this. It can say who can, and hand over the mandate reference that conversation will need.", nh: "Decision 5: Closed account", nev: "E15, E1", nq: undefined, np: ["This one comes from a single case in my notes: a closed account, mandates still registered, and no PIN to approve any change.", "The app can't fix that. What it can do is tell you who can, and hand you the mandate reference they'll ask for."] },
  { id: "6", h: 2700, t: "Managed in another app", alt: "AstroTalk AutoPay details, next charge ₹199 on 8 Dec 2026. Managed in GPay: only the app that created a payment permission can change it. Button: Open GPay at this AutoPay. Don't have GPay? Your bank can stop it with the reference shown.", note: "D6 · Another app. A mandate can only be changed in the app that created it, so the screen says why, opens GPay at this AutoPay, and gives the bank's route.", nh: "Decision 6: Another app", nev: "E3, E4, E5", nq: undefined, np: ["A mandate can only be changed in the app that created it, and reports from June and August 2026 say that's still true. So the screen says why, opens GPay right at this AutoPay, and shows the bank's route for people who don't use GPay anymore.", "Once moving between apps goes live, the main button becomes Move it to PhonePe. The flow section above shows that version."] },
  { id: "6b", h: 2280, t: "Back from GPay", alt: "Back from GPay sheet over the AstroTalk AutoPay: did you manage to stop it there? Options: Yes I stopped it, I couldn't stop it, I'm not sure. A note that the app will check the bank's record. Bank record 2 minutes ago: still active.", note: "D6 · Back from GPay. PhonePe asks what happened and then checks the bank's record. It doesn't assume the cancellation worked.", nh: "Decision 6: Back from GPay", nev: undefined, nq: "Question 2", np: ["When you come back from GPay, PhonePe asks what happened, then checks the bank's record. It doesn't assume the cancellation worked.", "Showing a success it never saw would just repeat the original problem, this time with PhonePe's name on it."] },
  { id: "7", h: 2640, t: "Payment details", alt: "Payment details: ₹699 paid to Youtube on 12 Dec 2026 from Axis Bank. Paid automatically, from your Youtube AutoPay approved on 12 Nov, next charge on 12 Jan 2027, with See or stop this AutoPay. Transaction ID, AutoPay reference, your reminder (9 Dec) and the bank notice (11 Dec). Something wrong with this payment?", note: "D7 · Receipt. The receipt links to the AutoPay behind it and shows both reminders that went out. The dispute button stays, but it's no longer the only thing to press.", nh: "Decision 7: Receipt", nev: "E1, E11", nq: undefined, np: ["Most people find out about an AutoPay when money leaves. So the receipt now links to the AutoPay behind it and shows both reminders that went out: ours three days before, and the bank's notice the day before.", "The dispute button is still there. It's just not the only thing to press anymore."] }
];

const metrics = [
  { id: "Metric 1", role: "North Star · lagging", dir: "down", t: "Disputes on AutoPay debits, per 10,000 active AutoPays", base: "Baseline: a bank partner's dispute log. Not known to me", ev: "E6" },
  { id: "Metric 2", role: "Input metric · leading", dir: "up", t: "Stops followed within 7 days by I've cancelled it already, or by opening Youtube", base: "Baseline: nothing to compare with" },
  { id: "Metric 3", role: "Input metric · leading", dir: "up", t: "Debit receipts where the person opened the AutoPay within 24 hours", base: "Baseline: no link exists today" },
  { id: "Metric 4", role: "Context metric", dir: "watch", t: "Trial approvals where the charge dates were on screen at the PIN", base: "For context only" }
];

const DIR_GLYPH: Record<string, string> = { down: "↓", up: "↑", watch: "~" };
const DIR_LABEL: Record<string, string> = { down: "Down", up: "Up", watch: "Watch" };

/* ---------- the end-to-end flow, drawn from board 06 ---------- */

type Node = { x: number; y: number; k?: string; t: string; sub?: string; out?: boolean; href?: string };
const NW = 180, NH = 72;
const nodes: Record<string, Node> = {
  s7: { x: 580, y: 0, k: "Screen 7", t: "Debit receipt", href: "#screen-7" },
  s1: { x: 0, y: 136, k: "Screen 1", t: "Approve AutoPay", href: "#screen-1" },
  s2: { x: 290, y: 136, k: "Screen 2", t: "AutoPay list", href: "#screen-2" },
  s3: { x: 580, y: 136, k: "Screen 3", t: "Stop sheet", href: "#screen-3" },
  s4: { x: 870, y: 136, k: "Screen 4", t: "Payments stopped", href: "#screen-4" },
  yt: { x: 1160, y: 136, t: "Youtube app", sub: "The plan is cancelled there", out: true },
  s5: { x: 580, y: 268, k: "Screen 5", t: "Closed account", href: "#screen-5" },
  bank: { x: 870, y: 268, t: "Airtel Payments Bank", sub: "Stops it with the reference", out: true },
  s6: { x: 580, y: 400, k: "Screen 6", t: "Managed in GPay", href: "#screen-6" },
  gpay: { x: 870, y: 400, t: "GPay app", sub: "Paused or cancelled there", out: true },
  s6b: { x: 1160, y: 400, k: "Screen 6b", t: "Did it work?", href: "#screen-6b" }
};
const mid = (n: Node) => n.y + NH / 2;

function FlowNode({ n }: { n: Node }) {
  const body = (
    <g className={n.out ? "ap-flow__node ap-flow__node--out" : "ap-flow__node"}>
      <rect x={n.x} y={n.y} width={NW} height={NH} rx="6" />
      {n.k ? (
        <>
          <text className="ap-flow__k" x={n.x + 14} y={n.y + 27}>{n.k}</text>
          <text className="ap-flow__t" x={n.x + 14} y={n.y + 50}>{n.t}</text>
        </>
      ) : (
        <>
          <text className="ap-flow__t" x={n.x + 14} y={n.y + 30}>{n.t}</text>
          <text className="ap-flow__sub" x={n.x + 14} y={n.y + 51}>{n.sub}</text>
        </>
      )}
    </g>
  );
  return n.href ? <a href={n.href} aria-label={`${n.k}: ${n.t}`}>{body}</a> : body;
}
function Edge({ x1, y1, x2, y2, label, main, lx, ly }: { x1: number; y1: number; x2: number; y2: number; label?: string; main?: boolean; lx?: number; ly?: number }) {
  return (
    <g className={main ? "ap-flow__edge ap-flow__edge--main" : "ap-flow__edge"}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {x2 > x1 && <rect x={x2 - 6} y={y2 - 4} width="6" height="8" />}
      {label && <text className="ap-flow__lbl" x={lx ?? (x1 + x2) / 2} y={ly ?? y1 - 10} textAnchor={lx ? "start" : "middle"}>{label}</text>}
    </g>
  );
}

function FlowMap() {
  const n = nodes;
  const trunkX = n.s2.x + 90;
  return (
    <svg className="ap-flow__svg" viewBox="0 0 1340 472" role="img" aria-label="End-to-end flow. Main path: Screen 1 Approve AutoPay, PIN, Screen 2 AutoPay list, tap Youtube, Screen 3 Stop sheet, PIN, Screen 4 Payments stopped, Open Youtube, then the Youtube app where the plan is cancelled. Screen 7 Debit receipt leads to Screen 3 through See or stop. From Screen 2, Spotify leads to Screen 5 Closed account and then Airtel Payments Bank. AstroTalk leads to Screen 6 Managed in GPay, the GPay app, and back to Screen 6b Did it work?">
      <Edge x1={n.s1.x + NW} y1={mid(n.s1)} x2={n.s2.x} y2={mid(n.s2)} label="PIN" main />
      <Edge x1={n.s2.x + NW} y1={mid(n.s2)} x2={n.s3.x} y2={mid(n.s3)} label="tap Youtube" main />
      <Edge x1={n.s3.x + NW} y1={mid(n.s3)} x2={n.s4.x} y2={mid(n.s4)} label="PIN" main />
      <Edge x1={n.s4.x + NW} y1={mid(n.s4)} x2={n.yt.x} y2={mid(n.yt)} label="Open Youtube" main />
      <Edge x1={n.s7.x + 90} y1={n.s7.y + NH} x2={n.s7.x + 90} y2={n.s3.y} label="See or stop" lx={n.s7.x + 102} ly={n.s7.y + NH + 36} main />
      <Edge x1={trunkX} y1={n.s2.y + NH} x2={trunkX} y2={mid(n.s6)} />
      <Edge x1={trunkX} y1={mid(n.s5)} x2={n.s5.x} y2={mid(n.s5)} label="Spotify" lx={trunkX + 12} ly={mid(n.s5) - 10} />
      <Edge x1={trunkX} y1={mid(n.s6)} x2={n.s6.x} y2={mid(n.s6)} label="AstroTalk" lx={trunkX + 12} ly={mid(n.s6) - 10} />
      <Edge x1={n.s5.x + NW} y1={mid(n.s5)} x2={n.bank.x} y2={mid(n.bank)} />
      <Edge x1={n.s6.x + NW} y1={mid(n.s6)} x2={n.gpay.x} y2={mid(n.gpay)} />
      <Edge x1={n.gpay.x + NW} y1={mid(n.gpay)} x2={n.s6b.x} y2={mid(n.s6b)} label="comes back" />
      {Object.entries(n).map(([k, v]) => <FlowNode key={k} n={v} />)}
    </svg>
  );
}

export default function AutoPayPage() {
  return (
    <CaseStudyLayout toc={TOC} accent={ACCENT} className={rcTheme}>
      <div className={`ap ${figtree.variable} ${apSerif.variable} ${plex.variable}`}>
        <section className="cs-hero cs-hero--video">
          <img
            className="cs-hero__video"
            src="/me/thumbnail_autopay.webp"
            alt="Five screens from the AutoPay redesign: approve, the AutoPay list, the stop sheet, payments stopped and the debit receipt"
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
            <span className="cs-tag">Mobile · Fintech</span>
          </div>
          <h1 className="cs-title__h">PhonePe AutoPay: knowing what you agreed to, and stopping it for real</h1>
          <p className="cs-title__lead">
            Before every debit the bank sends the merchant, amount, date and mandate reference, and the UPI app can
            read the same record. Even so, the person managing an AutoPay still does four jobs alone.
          </p>
          <p className="ap-disclaim">
            Not affiliated with PhonePe, Google Pay or any merchant or bank shown. No internal data. Every claim
            carries a tag for where it comes from.
          </p>
        </header>

        <div className="cs-meta">
          <div className="cs-meta__col"><span className="cs-meta__k">Role</span><span className="cs-meta__v">Product Designer</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Timeline</span><span className="cs-meta__v">Nov 2026</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Team</span><span className="cs-meta__v">Solo</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Skills</span><span className="cs-meta__v">Product thinking · Desk research · Service mapping · UX writing · Decision records</span></div>
        </div>

        {/* 01 — Problem and scope */}
        <section className="cs-sec" id="s-overview">
          <p className="cs-eyebrow">Problem and scope</p>
          <h2 className="cs-h2">People can&apos;t tell what an AutoPay will charge, or whether stopping it worked</h2>
          <p className="cs-lead ap-problem__s">
            A UPI AutoPay often starts as a ₹1 or ₹2 trial and becomes ₹699 a month, in one complaint on the same day.
            The approval screen shows the cap, not when the real charge starts. And when people stop it, the app
            revokes the bank&apos;s permission but says nothing about the merchant&apos;s plan, so many believe
            they&apos;ve cancelled when the plan can still bill them. <Ev ids="E7, E10" /> <Tag k="hyp">Hypothesis</Tag>
          </p>
          <dl className="ap-frame">
            <div>
              <dt>Who it&apos;s for</dt>
              <dd>Anyone managing a UPI AutoPay in PhonePe: a trial they forgot about, a monthly subscription, or a SIP, insurance premium or loan EMI they must not stop by mistake.</dd>
            </div>
            <div>
              <dt>Job to be done</dt>
              <dd>&ldquo;When a charge I didn&apos;t expect shows up, I want to see what I agreed to and stop the right thing, so I&apos;m never charged again for something I thought I&apos;d cancelled.&rdquo;</dd>
            </div>
            <div>
              <dt>Design question</dt>
              <dd>How might we show what an AutoPay will really charge before the PIN, and say honestly what a stop changes and what it doesn&apos;t?</dd>
            </div>
            <div>
              <dt>Why it matters</dt>
              <dd>A trial that quietly rolls into a paid plan is what designers call &ldquo;forced continuity&rdquo;, a known dark pattern. The answer here isn&apos;t blocking trials. It&apos;s making the charge and the stop easy to read.</dd>
            </div>
          </dl>

          <h3 className="cs-h3">Four jobs the person does alone</h3>

          <ol className="ap-jobs">
            {jobs.map((j, i) => (
              <li key={j.t} className="ap-card ap-job">
                <p className="ap-job__t">{j.t}</p>
                <p className="ap-job__d">{j.d}</p>
                <div className="ap-job__foot">
                  <Ev ids={j.ev} />
                  <span className="ap-job__n" aria-hidden="true">{i + 1}</span>
                </div>
              </li>
            ))}
          </ol>

          <div className="ap-scope">
            <div className="ap-scope__rows">
              <div className="ap-scope__row">
                <span className="ap-scope__k">In scope</span>
                <ul className="ap-chips">
                  {["Approval", "AutoPay list", "Stopping", "Result after stopping", "Closed account", "Another app", "Debit receipt"].map((c) => <li key={c} className="ap-chip">{c}</li>)}
                </ul>
              </div>
              <div className="ap-scope__row">
                <span className="ap-scope__k">Out of scope</span>
                <ul className="ap-chips">
                  {["Merchant checkout", "Card and NACH mandates", "Refunds", "Dispute handling"].map((c) => <li key={c} className="ap-chip ap-chip--out">{c}</li>)}
                </ul>
              </div>
            </div>
            <dl className="ap-legend" aria-label="How claims are marked">
              <div><dt><Tag k="fact">Fact</Tag></dt><dd>Published rule or doc</dd></div>
              <div><dt><Tag k="rep">Reported</Tag></dt><dd>News or complaint, unverified</dd></div>
              <div><dt><Tag k="asm">Assumption</Tag></dt><dd>A number I picked</dd></div>
              <div><dt><Tag k="hyp">Hypothesis</Tag></dt><dd>I believe it, would test it</dd></div>
            </dl>
          </div>

          <More>
            <ol className="ap-more__list">
              <li><b>What they agreed to.</b> A ₹1 or ₹2 trial becomes ₹699 a month, and in one September 2026 complaint the ₹699 went out the same day. Approval screens tend to show the cap, not when the real charge starts. <Ev ids="E7, E8, E12" /> <Tag k="hyp">Hypothesis</Tag></li>
              <li><b>Which thing to stop.</b> The bank holds the permission to debit. The merchant holds the plan. Revoking the first leaves the second running, and many people believe deleting the merchant&apos;s app ends both. <Ev ids="E10, E9" /></li>
              <li><b>Where it can be changed.</b> Only in the app that created the mandate. NPCI asked for a view across apps by December 2025, but reports in mid-2026 still described it as being built. <Ev ids="E3, E4, E5" /></li>
              <li><b>What happened afterwards.</b> After a revoke, apps usually report the AutoPay as cancelled. Nothing says whether the plan is still running or whether the merchant can bill some other way. <Ev ids="E10" /> <Tag k="hyp">Hypothesis</Tag></li>
            </ol>
          </More>
        </section>

        {/* 02 — Still a problem? */}
        <section className="cs-sec" id="s-now">
          <p className="cs-eyebrow">Is it still a problem? Checked 22 Nov 2026</p>
          <h2 className="cs-h2">Apps let you cancel now, but still don&apos;t explain what you&apos;re cancelling</h2>

          <div className="ap-status">
            {status.map((col) => (
              <div key={col.k} className={`ap-card ap-status__col ap-status__col--${col.tone}`}>
                <div className="ap-status__head">
                  <span className="ap-status__n">{col.n}</span>
                  <div>
                    <p className="ap-status__k">{col.k}</p>
                    <p className="ap-status__sub">{col.sub}</p>
                  </div>
                </div>
                <ul className="ap-status__list">
                  {col.items.map((it) => (
                    <li key={it.t}>
                      <span>{it.t}</span>
                      {"hyp" in it && it.hyp ? <Tag k="hyp">Hypothesis</Tag> : <Ev ids={(it as { ev: string }).ev} />}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="ap-why">
            <div className="ap-card ap-why__date">
              <p className="ap-why__big">Feb 2026</p>
              <p className="ap-why__d">RBI asks NPCI to look into rising complaints of wrong AutoPay debits and people unable to cancel</p>
              <Ev ids="E6" />
            </div>
            <InViewOnce className="ap-card ap-bars">
              <p className="ap-bars__k">E-mandate debits at the top ten banks, May <Ev ids="E14" /></p>
              <div className="ap-bars__row">
                <span className="ap-bars__y">2025</span>
                <span className="ap-bars__track"><span className="ap-bars__fill" style={{ width: "36%" }} /></span>
                <span className="ap-bars__v">577 mn</span>
              </div>
              <div className="ap-bars__row ap-bars__row--now">
                <span className="ap-bars__y">2026</span>
                <span className="ap-bars__track"><span className="ap-bars__fill" style={{ width: "100%" }} /></span>
                <span className="ap-bars__v">1.6 bn</span>
              </div>
              <p className="ap-bars__d">Nearly three times as many in a year</p>
            </InViewOnce>
          </div>

          <More>
            <p>The work in progress is about seeing mandates in one place. None of it touches the gap between the mandate and the plan, which is the subject of this study.</p>
            <p><b>What I couldn&apos;t check.</b> The live Google Pay and PhonePe screens. The fixed column comes from help pages and complaints. Before presenting this, screenshot four moments on a real phone: a trial approval, the message after deleting an AutoPay, a debit receipt, and a mandate created in another app.</p>
          </More>
        </section>

        {/* 03 — Evidence */}
        <section className="cs-sec" id="s-evidence">
          <p className="cs-eyebrow">Evidence and where the rules go quiet</p>
          <h2 className="cs-h2">What the rules say, and what they leave open</h2>

          <div className="ap-ev">
            <div className="ap-ev__group">
              <p className="ap-ev__head"><Tag k="fact">6</Tag> Rules and product docs</p>
              <ul className="ap-ev__list">
                {evidence.filter((e) => FACT.has(e.id)).map((e) => (
                  <li key={e.id}><Ev ids={e.id} /><span className="ap-ev__t">{e.t}</span><span className="ap-ev__src">{e.src}</span></li>
                ))}
              </ul>
            </div>
            <div className="ap-ev__group">
              <p className="ap-ev__head"><Tag k="rep">9</Tag> Reported, not verified</p>
              <ul className="ap-ev__list">
                {evidence.filter((e) => !FACT.has(e.id)).map((e) => (
                  <li key={e.id}><Ev ids={e.id} /><span className="ap-ev__t">{e.t}</span><span className="ap-ev__src">{e.src}</span></li>
                ))}
              </ul>
            </div>
          </div>

          <h3 className="cs-h3">Where the rules go quiet</h3>
          <div className="ap-gaps">
            {gaps.map((g, gi) => (
              <div key={g.q} className="ap-card ap-gap">
                <span className="ap-gap__q" aria-hidden="true">{gi + 1}</span>
                <div>
                  <p className="ap-gap__t">{g.q}</p>
                  <p className="ap-gap__d">{g.d}</p>
                  <Ev ids={g.ev} />
                </div>
              </div>
            ))}
          </div>
          <p className="cs-note">I haven&apos;t read OC-223 itself. Where it and the newer reports disagree on timing, the screens follow the reports.</p>
        </section>

        {/* 04 — Journey today */}
        <section className="cs-sec" id="s-journey">
          <p className="cs-eyebrow">Today&apos;s journey and where it fails</p>
          <h2 className="cs-h2">A ₹2 trial, a month later</h2>

          <div className="ap-journey__score">
            <p className="ap-journey__big"><b>4</b> of 6</p>
            <p className="ap-journey__d">steps fail, each at a moment when the bank or the app already knew the missing fact</p>
          </div>

          <InViewOnce className="ap-journey">
            <ol className="ap-journey__steps">
              {steps.map((s) => (
                <li key={s.n} className={s.f ? "ap-step ap-step--fail" : "ap-step"}>
                  <span className="ap-step__dot" aria-hidden="true">{s.n}</span>
                  <p className="ap-step__k">Step {s.n}</p>
                  <p className="ap-step__t">{s.t}</p>
                  <p className="ap-step__d">{s.d}</p>
                  <span className="ap-tags">
                    {s.ev && <Ev ids={s.ev} />}
                    {s.hyp && <Tag k="hyp">Hypothesis</Tag>}
                  </span>
                  {s.f ? (
                    <p className="ap-step__f"><span className="ap-step__fk">{s.f}</span>{s.ft}</p>
                  ) : (
                    <p className="ap-step__ok">Nothing breaks here, if the SMS gets read</p>
                  )}
                  {s.money && <p className={s.n === 6 ? "ap-step__money ap-step__money--next" : "ap-step__money"}>{s.money}</p>}
                </li>
              ))}
            </ol>
          </InViewOnce>
          <p className="cs-note">Built from public help pages and the reported cases above. Nobody was observed doing it, so read it as a map of where things can go wrong.</p>

          <div className="ap-split">
            <div className="ap-card ap-callout">
              <p className="ap-callout__k">What the four failures share</p>
              <p>The person isn&apos;t careless at any step. Each failure happens when the bank or the app already held the missing fact (the start date, who holds the permission, which AutoPay a debit came from, whether the plan has ended) and didn&apos;t show it.</p>
            </div>
            <div className="ap-card ap-callout ap-callout--quiet">
              <p className="ap-callout__k">What would change this map</p>
              <p>Watching six to eight people who had a surprise trial debit go through their own UPI app. Step 4 is the weakest guess: how many people read the bank&apos;s SMS decides how much the redesign&apos;s reminder is worth.</p>
            </div>
          </div>
        </section>

        {/* 05 — Root cause */}
        <section className="cs-sec" id="s-root">
          <p className="cs-eyebrow">Root cause and who holds what</p>
          <h2 className="cs-h2">Two records, five owners, one gap</h2>

          <div className="ap-owners" role="group" aria-label="Who holds what">
            <div className="ap-owners__person">
              <p className="ap-owners__pt">Person</p>
              <p className="ap-owners__pd">Approves, forgets, tries to stop it</p>
              <ul className="ap-owners__acts">
                <li><span>signs up, cancels the plan</span><b aria-hidden="true">→ plan</b></li>
                <li><span>approves, stops it with the PIN</span><b aria-hidden="true">→ mandate</b></li>
              </ul>
            </div>
            <div className="ap-owners__lanes">
              <div className="ap-lane ap-lane--plan">
                <p className="ap-lane__k">The plan · held by the merchant</p>
                <div className="ap-lane__nodes">
                  <div className="ap-node"><p className="ap-node__t">Merchant (Youtube)</p><p className="ap-node__d">Holds the plan and the trial terms</p></div>
                  <p className="ap-lane__edge">asks to charge →</p>
                </div>
              </div>
              <div className="ap-gapline" role="note">
                <span>No link. The app can&apos;t see the plan.</span>
              </div>
              <div className="ap-lane ap-lane--mandate">
                <p className="ap-lane__k">The mandate · held by the bank</p>
                <div className="ap-lane__nodes ap-lane__nodes--4">
                  <div className="ap-node"><p className="ap-node__t">Payment aggregator</p><p className="ap-node__d">Registers the mandate, sends debit requests</p></div>
                  <div className="ap-node ap-node--app"><p className="ap-node__t">UPI app (PhonePe)</p><p className="ap-node__d">Shows mandates, takes the PIN. Changes only its own <Ev ids="E4" /></p></div>
                  <div className="ap-node"><p className="ap-node__t">Bank</p><p className="ap-node__d">Holds the mandate, sends the notice, debits</p></div>
                  <div className="ap-node"><p className="ap-node__t">NPCI</p><p className="ap-node__d">Runs UPI and the AutoPay rules</p></div>
                </div>
              </div>
            </div>
          </div>

          <div className="ap-whys">
            <p className="ap-whys__k">Asking why, for the trial in the journey <Tag k="hyp">Interpretation</Tag></p>
            <ol>
              {whys.map((w) => (
                <li key={w.q}>
                  <p className="ap-whys__q">{w.q}</p>
                  <p className="ap-whys__a">{w.a} {w.ev && <Ev ids={w.ev} />}</p>
                </li>
              ))}
            </ol>
            <p className="ap-whys__so">So the design has to show both records, and be honest about the one the app can&apos;t see</p>
          </div>

          <More label="What this means for the design">
            <p>Whether money leaves depends on two records: the mandate, held by the bank under NPCI&apos;s rules, and the plan, held by the merchant. They have different owners and are stopped in different places. The UPI app can read and change the mandate, and only if it created it. It can&apos;t see the plan at all. All four failures in the journey sit in that gap, and the work in progress doesn&apos;t close it.</p>
          </More>
        </section>

        {/* 06 — Concept and flow */}
        <section className="cs-sec" id="s-flow">
          <p className="cs-eyebrow">The concept and the end-to-end flow</p>
          <h2 className="cs-h2">Act on the mandate, be honest about the plan</h2>
          <p className="cs-lead">
            PhonePe acts on mandates it created, says plainly what it can&apos;t see, and when another app or a bank
            has to act, sends the person there with the reference they&apos;ll need.
          </p>

          <div className="ap-flow">
            <div className="ap-flow__wide"><FlowMap /></div>
            <ol className="ap-flow__narrow" aria-hidden="true">
              <li className="ap-flow__path">
                <p className="ap-flow__pk">Main path</p>
                <p><a href="#screen-1">1 Approve</a> <i>PIN</i> <a href="#screen-2">2 List</a> <i>tap Youtube</i> <a href="#screen-3">3 Stop sheet</a> <i>PIN</i> <a href="#screen-4">4 Payments stopped</a> <i>Open Youtube</i> <span className="ap-flow__out">Youtube app</span></p>
              </li>
              <li className="ap-flow__path"><p className="ap-flow__pk">From a debit</p><p><a href="#screen-7">7 Receipt</a> <i>See or stop</i> <a href="#screen-3">3 Stop sheet</a></p></li>
              <li className="ap-flow__path"><p className="ap-flow__pk">Spotify</p><p><a href="#screen-5">5 Closed account</a> <i>reference</i> <span className="ap-flow__out">Airtel Payments Bank</span></p></li>
              <li className="ap-flow__path"><p className="ap-flow__pk">AstroTalk</p><p><a href="#screen-6">6 Managed in GPay</a> <i>Open GPay</i> <span className="ap-flow__out">GPay app</span> <i>comes back</i> <a href="#screen-6b">6b Did it work?</a></p></li>
            </ol>
            <ul className="ap-flow__key" aria-hidden="true">
              <li><span className="ap-k ap-k--main" />Main path</li>
              <li><span className="ap-k ap-k--branch" />Branches</li>
              <li><span className="ap-k ap-k--out" />Outside PhonePe</li>
            </ul>
          </div>

          <ul className="ap-principles">
            {principles.map((p) => (
              <li key={p.t} className="ap-card ap-principle">
                <span className="ap-tile"><Icon d={p.icon} /></span>
                <div><p className="ap-principle__t">{p.t}</p><p className="ap-principle__d">{p.d}</p></div>
              </li>
            ))}
          </ul>
          <p className="cs-note">Later version: once moving between apps is live <Ev ids="E3, E4, E5" />, screen 6 can offer Move it to PhonePe instead of the trip to GPay.</p>
        </section>

        {/* 07 — Decisions */}
        <section className="cs-sec" id="s-decisions">
          <p className="cs-eyebrow">Decisions, reasons and trade-offs</p>
          <h2 className="cs-h2">Seven decisions, and what each one costs</h2>
          <ul className="ap-dkey" aria-label="Key">
            <li><b className="ap-sign ap-sign--plus">+</b>For the person</li>
            <li><b className="ap-sign ap-sign--biz">₹</b>For the business</li>
            <li><b className="ap-sign ap-sign--cost">−</b>What it costs</li>
          </ul>

          <div className="ap-decisions">
            {decisions.map((d) => (
              <article key={d.id} className="ap-card ap-dec">
                <div className="ap-dec__top">
                  <span className="ap-tag ap-tag--id">{d.id}</span>
                  <a className="ap-dec__s" href={`#${d.anchor}`}>{d.s}</a>
                </div>
                <p className="ap-dec__t">{d.t}</p>
                <ul className="ap-dec__rows">
                  <li><b className="ap-sign ap-sign--plus" aria-label="For the person">+</b>{d.plus}</li>
                  <li><b className="ap-sign ap-sign--biz" aria-label="For the business">₹</b>{d.biz}</li>
                  <li><b className="ap-sign ap-sign--cost" aria-label="What it costs">−</b>{d.cost}</li>
                </ul>
                <details className="ap-dec__more">
                  <summary>Reasoning</summary>
                  <p>{d.full}</p>
                  <p><b>Person.</b> {d.fullPlus}</p>
                  <p><b>Business.</b> {d.fullBiz}</p>
                  <p><b>Cost.</b> {d.fullCost}</p>
                  <span className="ap-tags">
                    {d.ev && <Ev ids={d.ev} />}
                    {d.hyp && <Tag k="hyp">Hypothesis</Tag>}
                    {d.fact && <Tag k="fact">Fact</Tag>}
                  </span>
                </details>
              </article>
            ))}
            <article className="ap-card ap-dec ap-dec--dropped">
              <p className="ap-dec__k">Considered and dropped</p>
              <ul className="ap-dropped">
                <li><s>A Stop everything button</s><span>Makes stopping an SIP by accident too easy</span></li>
                <li><s>Marking the plan cancelled on return from Youtube</s><span>The app has no way to know</span></li>
                <li><s>Move it to PhonePe on screen 6, now</s><span>Moving between apps isn&apos;t confirmed live <Ev ids="E4, E5" /></span></li>
              </ul>
            </article>
          </div>
        </section>

        {/* 08 — Before and after */}
        <section className="cs-sec" id="s-before-after">
          <p className="cs-eyebrow">Before and after</p>
          <h2 className="cs-h2">From one Cancel button to two honest lines</h2>

          <div className="ap-ba">
            <figure className="ap-ba__col">
              <figcaption className="ap-ba__k">Before · a typical flow today</figcaption>
              <div className="cs-plate ap-before-img">
                <img
                  src="/case/autopay/before-today.png"
                  alt="A typical AutoPay screen today: a list of three active mandates, a Cancel this AutoPay dialog that says you won't be charged in future, and a toast saying AutoPay cancelled successfully"
                  width={340}
                  height={651}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="cs-note">A composite drawn from public help pages <Ev ids="E10, E11" />, not a screenshot of any one app.</p>
            </figure>

            <figure className="ap-ba__col ap-ba__col--after">
              <figcaption className="ap-ba__k">After · screens 3 and 4</figcaption>
              <div className="ap-ba__shots">
                <div className="cs-plate ap-shot"><img src="/case/autopay/screen-3.webp" alt={screens[2].alt} width={1170} height={3000} loading="lazy" decoding="async" /></div>
                <div className="cs-plate ap-shot"><img src="/case/autopay/screen-4.webp" alt={screens[3].alt} width={1170} height={2760} loading="lazy" decoding="async" /></div>
              </div>
            </figure>
          </div>

          <ol className="ap-changed">
            {[
              ["Names", "YOUTUBE MEDIA PVT LTD", "Youtube, with the registered name underneath for checking a statement"],
              ["Order", "Grouped by status", "Ordered by the next debit, trials about to convert on top"],
              ["The choice", "One Cancel button", "Named actions, each saying what it does and what it leaves running"],
              ["The promise", "You won't be charged in future", "Bank confirmed, plan unknown"]
            ].map(([k, a, b]) => (
              <li key={k} className="ap-changed__row">
                <p className="ap-changed__k">{k}</p>
                <p className="ap-changed__a">{a}</p>
                <span className="ap-changed__arrow" aria-hidden="true">→</span>
                <p className="ap-changed__b">{b}</p>
              </li>
            ))}
          </ol>
          <p className="cs-note">You won&apos;t be charged in future is a promise the app can&apos;t keep for the merchant&apos;s side <Ev ids="E10" />.</p>
        </section>

        {/* Final screens — exactly as designed, in their sequence */}
        <section className="cs-sec" id="s-screens">
          <p className="cs-eyebrow">Final screens</p>
          <h2 className="cs-h2">Eight screens, each with its design note</h2>
          <p className="cs-lead">In flow order. Tap any screen or note to open it full size.</p>

          <div className="ap-stage">
            {screens.map((s) => (
              <figure key={s.id} id={`screen-${s.id}`} className="ap-stage__item">
                <div className="cs-plate ap-stage__shot">
                  <img src={`/case/autopay/screen-${s.id}.webp`} alt={s.alt} width={1170} height={s.h} style={{ aspectRatio: `1170 / ${s.h}` }} loading="lazy" decoding="async" />
                </div>
                <figcaption className="ap-stage__k"><span>{s.id}</span>{s.t}</figcaption>
                <div className="ap-stage__note ap-note">
                  <div className="ap-note__head">
                    <span className="ap-note__k">{s.nh}</span>
                    <span className="ap-tags">
                      {s.nev && <Ev ids={s.nev} />}
                      {s.nq && <Tag k="hyp">{s.nq}</Tag>}
                    </span>
                  </div>
                  {s.np.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
                </div>
              </figure>
            ))}
          </div>
        </section>

        {/* 09 — Measuring impact */}
        <section className="cs-sec" id="s-impact">
          <p className="cs-eyebrow">How impact would be measured</p>
          <h2 className="cs-h2">How I&apos;d know it worked</h2>
          <p className="ap-unmeasured">Nothing here has been measured</p>
          <p className="cs-lead ap-metrics__why">
            One North Star metric the redesign has to move, two leading input metrics that show early whether it&apos;s
            working, one context metric, and a guardrail so the fix doesn&apos;t quietly break the AutoPays people rely on.
          </p>

          <ul className="ap-metrics">
            {metrics.map((m) => (
              <li key={m.id} className={`ap-card ap-metric ap-metric--${m.dir}`}>
                <span className="ap-tag ap-tag--id">{m.id}</span>
                <span className="ap-metric__role">{m.role}</span>
                <span className="ap-metric__dir" aria-label={DIR_LABEL[m.dir]}>{DIR_GLYPH[m.dir]}</span>
                <p className="ap-metric__t">{m.t}</p>
                <p className="ap-metric__b">{m.base} {m.ev && <Ev ids={m.ev} />}</p>
              </li>
            ))}
          </ul>

          <div className="ap-card ap-guard">
            <span className="ap-tag ap-tag--id">Guardrail metric</span>
            <p className="ap-guard__t">Accidental stops on locked AutoPays</p>
            <p className="ap-guard__d">Track stops on SIPs, insurance premiums and loan EMIs for the first 30 days. If they rise more than 10% against the control group, pause the rollout and look at the list screen first.</p>
            <Tag k="asm">Assumption · 10% threshold</Tag>
          </div>

          <div className="ap-model">
            <p className="ap-model__k">An illustration of metric 1, not a forecast</p>
            <div className="ap-model__eq">
              <div className="ap-model__term"><p className="ap-model__n">1,000</p><p className="ap-model__d">AutoPay disputes a month</p><Tag k="asm">Assumption</Tag></div>
              <span className="ap-model__op" aria-hidden="true">×</span>
              <div className="ap-model__term"><p className="ap-model__n">30%</p><p className="ap-model__d">thought they had already cancelled</p><Tag k="asm">Assumption</Tag></div>
              <span className="ap-model__op" aria-hidden="true">×</span>
              <div className="ap-model__term"><p className="ap-model__n">1 in 3</p><p className="ap-model__d">use the receipt link to stop it instead</p><Tag k="asm">Assumption</Tag></div>
              <span className="ap-model__op" aria-hidden="true">≈</span>
              <div className="ap-model__term ap-model__term--res"><p className="ap-model__n">100</p><p className="ap-model__d">fewer disputes a month</p></div>
            </div>
            <p className="cs-note">Every input is a number I chose to show how metric 1 could move. Swap in a bank partner&apos;s data before quoting any result.</p>
          </div>

          <h3 className="cs-h3">How I&apos;d test it</h3>
          <ul className="ap-tests">
            <li className="ap-card"><span className="ap-tag ap-tag--id">Decision 1</span><p>A/B test on new approvals, since it only changes one screen</p></li>
            <li className="ap-card"><span className="ap-tag ap-tag--id">Decision 2</span><p>List order behind a holdout group, with the guardrail on from day one</p></li>
            <li className="ap-card"><span className="ap-tag ap-tag--id">Decision 3</span><p>Stop sheet in moderated sessions first, because a wrong pick there costs someone money</p></li>
          </ul>
        </section>

        {/* 10 — Risks and next research */}
        <section className="cs-sec" id="s-next">
          <p className="cs-eyebrow">Dependencies, risks and what to research next</p>
          <h2 className="cs-h2">What has to be true, and what I&apos;d check first</h2>

          <div className="ap-next">
            <div className="ap-card ap-next__col">
              <p className="ap-next__k">Dependencies</p>
              <ul>
                <li>The bank&apos;s record of each mandate, and a deep link into the app that created it, so screen 6 opens GPay at the right AutoPay <Ev ids="E4" /></li>
                <li>NPCI&apos;s view across apps. Without it, an AutoPay made in GPay doesn&apos;t appear in PhonePe at all <Ev ids="E3, E4" /></li>
                <li>A quick revoke confirmation. Payments stopped only appears after the bank confirms</li>
                <li>A scheduler for Stop when the trial ends. As far as I know UPI has no future-dated revoke <Tag k="hyp">Hypothesis</Tag></li>
              </ul>
            </div>
            <div className="ap-card ap-next__col">
              <p className="ap-next__k">Risks</p>
              <ul>
                <li>Someone stops an SIP or premium in a hurry. The lock chips and the guardrail exist for this</li>
                <li>Merchants lose trial conversions under decisions 1 and 3 and push back</li>
                <li>A scheduled stop fails and the person is charged after being told they wouldn&apos;t be. That&apos;s why the option is held back</li>
                <li>Moving between apps ships and screen 6 looks dated. The later version is ready <Ev ids="E5" /></li>
              </ul>
            </div>
            <div className="ap-card ap-next__col ap-next__col--q">
              <p className="ap-next__k">Open questions</p>
              <ol>
                <li><b>1</b> When does moving between apps go live, and can an app revoke a mandate it didn&apos;t create? <Ev ids="E3, E4, E5" /></li>
                <li><b>2</b> Do people read may still be running the way it&apos;s meant?</li>
                <li><b>3</b> Does a reminder three days before a trial converts prevent more surprise debits than the bank&apos;s 24-hour notice alone?</li>
                <li><b>4</b> What share of AutoPay disputes come from people who thought they had already cancelled?</li>
              </ol>
            </div>
          </div>

          <p className="cs-note ap-credit">
            Unofficial student concept. Not affiliated with or endorsed by PhonePe, Google Pay, NPCI or any merchant
            or bank named. The before flow is a composite; the after screens are my designs.
          </p>
        </section>
      </div>
    </CaseStudyLayout>
  );
}
