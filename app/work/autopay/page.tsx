import type { Metadata } from "next";
import { Inter, Libre_Baskerville, IBM_Plex_Mono } from "next/font/google";
import { rcTheme } from "@/lib/rcFonts";
import QuoteStrip from "@/components/QuoteStrip";
import CaseStudyLayout, { type Toc } from "@/components/CaseStudyLayout";
import ProtoFlow from "@/components/ProtoFlow";
import InViewOnce from "@/components/InViewOnce";
import ApArt, { type ArtKey } from "@/components/autopay/ApArt";
import Film from "@/components/autopay/Film";
import FlowMap from "@/components/autopay/FlowMap";
import ScreensBoard from "@/components/autopay/ScreensBoard";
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
  { id: "s-decisions", num: "06", label: "Decisions", star: true },
  { id: "s-screens", num: "07", label: "Final screens", star: true },
  { id: "s-flow", num: "08", label: "Core flows", star: true },
  { id: "s-constraints", num: "09", label: "Constraints" },
  { id: "s-before-after", num: "10", label: "Before and after" },
  { id: "s-impact", num: "11", label: "Measuring impact" },
  { id: "s-next", num: "12", label: "Risks and next" }
];

/* ---------- claim tags: the file's own legend ---------- */

type Kind = "fact" | "rep" | "asm" | "hyp";
const KIND_LABEL: Record<Kind, string> = { fact: "Fact", rep: "Reported", asm: "Assumption", hyp: "Hypothesis" };
const FACT = new Set(["E1", "E2", "E3", "E10", "E11", "E12"]);

function Tag({ k, children }: { k: Kind; children: ReactNode }) {
  return <span className={`ap-tag ap-tag--${k}`}>{children}</span>;
}
// evidence chips, used only on the final screens: rules are filled, reports outlined,
// and hovering one shows the source line it points to
function Ev({ ids }: { ids: string }) {
  return (
    <span className="ap-tags">
      {ids.split(",").map((s) => s.trim()).map((id) => (
        <span key={id} className={`ap-tag ap-tag--${FACT.has(id) ? "fact" : "rep"}`} title={`${FACT.has(id) ? "Fact" : "Reported"}: ${evidence.find((e) => e.id === id)?.t ?? ""}`}>Evidence {id.slice(1)}</span>
      ))}
    </span>
  );
}
function More({ label = "More context", wide, children }: { label?: string; wide?: boolean; children: ReactNode }) {
  return (
    <details className={wide ? "ap-more ap-more--wide" : "ap-more"}>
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
  { icon: I.alert, t: "Work out what they agreed to", d: "A ₹1 trial, then ₹699 the same day" },
  { icon: I.lock, t: "Pick which thing to stop", d: "Payments sit with the bank. The plan sits with the merchant" },
  { icon: I.ext, t: "Find where to change it", d: "Only in the app that created it" },
  { icon: I.dash, t: "Read what happened", d: "Cancelled says nothing about the plan" }
];

const status = [
  {
    tone: "fixed", n: 3, k: "Fixed", sub: "In every major app today",
    items: [
      { t: "Cancel or pause with the PIN" },
      { t: "A notice 24 hours before each debit" },
      { t: "PhonePe tells the merchant about a revoke" }
    ]
  },
  {
    tone: "prog", n: 3, k: "In progress", sub: "Announced, not confirmed live",
    items: [
      { t: "One app showing every mandate" },
      { t: "Moving a mandate to another app" },
      { t: "Total cost shown before consent" }
    ]
  },
  {
    tone: "open", n: 4, k: "Not fixed", sub: "What this study works on",
    items: [
      { t: "Trial terms at approval" },
      { t: "The plan still runs after a revoke" },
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
  { q: "Can another app change a mandate?", d: "The circular said December 2025. Reports from June and August 2026 say it's still coming, so the screens follow the redirect and treat moving as a later version." },
  { q: "What counts as a free trial?", d: "No rule defines a trial that starts with a ₹1 or ₹2 debit. The approval screen is the only place the terms can be made plain." },
  { q: "Why no reminder before a trial converts?", d: "The 24-hour notice comes before every debit. Nothing asks for one before a trial turns into a paid plan, which is when people get caught." },
  { q: "What if there's no PIN to give?", d: "Withdrawing needs authentication. With the linked account closed there's nothing to authenticate with, and I found no rule for that case." }
];

type Step = { n: number; t: string; d: string; hyp?: boolean; f?: string; ft?: string; money?: string };
const steps: Step[] = [
  { n: 1, t: "Starts a ₹2 trial", d: "In the Youtube app, picks UPI AutoPay", money: "₹2" },
  { n: 2, t: "Approves with the PIN", d: "Sees Youtube's company name and up to ₹699, monthly", hyp: true, f: "Fail 1", ft: "The cap reads like the price. The start date of the ₹699 isn't the first thing on screen" },
  { n: 3, t: "Deletes the Youtube app", d: "Decides the shows aren't worth it", f: "Fail 2", ft: "Thinks the payments stop. The mandate sits with the bank and stays active" },
  { n: 4, t: "Bank SMS, a day before", d: "Lands among OTPs and offers. Read? Unknown" },
  { n: 5, t: "₹699 goes out", d: "Finds the debit, taps Report a problem", hyp: true, f: "Fail 3", ft: "The receipt doesn't link to the AutoPay, so a dispute is the only way forward", money: "₹699" },
  { n: 6, t: "Revokes the AutoPay", d: "Enters the PIN, sees AutoPay cancelled", f: "Fail 4", ft: "Nothing says the plan may still be running, or that Youtube can bill another way", money: "₹699 next month?" }
];

const whys = [
  { q: "Why was ₹699 taken?", a: "The mandate was still active at the bank" },
  { q: "Why was it active?", a: "Deleting Youtube's app felt like cancelling" },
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

type Decision = { id: string; s: string; anchor: string; t: string; plus: string; biz: string; cost: string; full: string; fullPlus: string; fullBiz: string; fullCost: string; hyp?: boolean; fact?: boolean };
const decisions: Decision[] = [
  {
    id: "Decision 1", s: "Screen 1", anchor: "screen-1", t: "Lead with the first full charge and its date",
    plus: "Knows the deal before the PIN", biz: "Fewer 'never agreed' disputes", cost: "Some trials convert less",
    full: "Lead the approval with the first full charge and its date. State the ₹2 setup charge and what a year costs. Put the cap last.",
    fullPlus: "They see what they're agreeing to before the PIN, which is where the trial complaints went wrong.",
    fullBiz: "Fewer 'I never agreed to this' disputes, and in line with the disclosure NPCI is reportedly working towards.",
    fullCost: "Some trials may convert less, and merchants may object."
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
    fullCost: "Admits the app can't finish the job on its own."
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
    fullBiz: "Works under today's rules and switches to moving when that ships.",
    fullCost: "Still a trip to another app. Depends on NPCI's view across apps to show the mandate at all."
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
  { id: "6", h: 2700, t: "Managed in another app", alt: "AstroTalk AutoPay details, next charge ₹199 on 8 Dec 2026. Managed in GPay: only the app that created a payment permission can change it. Button: Open GPay at this AutoPay. Don't have GPay? Your bank can stop it with the reference shown.", note: "D6 · Another app. A mandate can only be changed in the app that created it, so the screen says why, opens GPay at this AutoPay, and gives the bank's route.", nh: "Decision 6: Another app", nev: "E3, E4, E5", nq: undefined, np: ["A mandate can only be changed in the app that created it, and reports from June and August 2026 say that's still true. So the screen says why, opens GPay right at this AutoPay, and shows the bank's route for people who don't use GPay anymore.", "Once moving between apps goes live, the main button becomes Move it to PhonePe. The flow section below shows that version."] },
  { id: "6b", h: 2280, t: "Back from GPay", alt: "Back from GPay sheet over the AstroTalk AutoPay: did you manage to stop it there? Options: Yes I stopped it, I couldn't stop it, I'm not sure. A note that the app will check the bank's record. Bank record 2 minutes ago: still active.", note: "D6 · Back from GPay. PhonePe asks what happened and then checks the bank's record. It doesn't assume the cancellation worked.", nh: "Decision 6: Back from GPay", nev: undefined, nq: "Question 2", np: ["When you come back from GPay, PhonePe asks what happened, then checks the bank's record. It doesn't assume the cancellation worked.", "Showing a success it never saw would just repeat the original problem, this time with PhonePe's name on it."] },
  { id: "7", h: 2640, t: "Payment details", alt: "Payment details: ₹699 paid to Youtube on 12 Dec 2026 from Axis Bank. Paid automatically, from your Youtube AutoPay approved on 12 Nov, next charge on 12 Jan 2027, with See or stop this AutoPay. Transaction ID, AutoPay reference, your reminder (9 Dec) and the bank notice (11 Dec). Something wrong with this payment?", note: "D7 · Receipt. The receipt links to the AutoPay behind it and shows both reminders that went out. The dispute button stays, but it's no longer the only thing to press.", nh: "Decision 7: Receipt", nev: "E1, E11", nq: undefined, np: ["Most people find out about an AutoPay when money leaves. So the receipt now links to the AutoPay behind it and shows both reminders that went out: ours three days before, and the bank's notice the day before.", "The dispute button is still there. It's just not the only thing to press anymore."] }
];

/* what was fixed before the design started, and what the design does about it */
type Constraint = { art: ArtKey; who: string; t: string; d: string; to: string; toLabel: string; k?: Kind };
const constraints: Constraint[] = [
  {
    art: "made", who: "UPI", t: "Only the app that created an AutoPay can change it", k: "rep",
    d: "PhonePe can't stop one made in GPay, so the screen says why and opens GPay at that AutoPay.", to: "screen-6", toLabel: "Screen 6"
  },
  {
    art: "split", who: "The merchant", t: "Stopping the payments doesn't end the plan", k: "fact",
    d: "The merchant holds the plan and PhonePe can't see it. The result shows what the bank confirmed, then says the plan may still be running.", to: "screen-4", toLabel: "Screen 4"
  },
  {
    art: "once", who: "RBI", t: "Once it's approved, a debit up to ₹15,000 needs no PIN", k: "fact",
    d: "Approving is the one time the person has to stop and enter a PIN, so the first full charge and its date go there.", to: "screen-1", toLabel: "Screen 1"
  },
  {
    art: "nopin", who: "The bank", t: "A closed account has no PIN to approve a change with", k: "rep",
    d: "Nothing in the app can fix that. The screen names the bank that can, and gives the reference they'll ask for.", to: "screen-5", toLabel: "Screen 5"
  },
  {
    art: "nodata", who: "My access", t: "I had no data from PhonePe",
    d: "I marked every number I picked as an assumption. With no baseline to compare against, I don't claim a result.", to: "s-impact", toLabel: "Measuring impact"
  },
  {
    art: "public", who: "My research", t: "I worked alone, from public sources",
    d: "I built the journey from help pages and reported cases. I didn't watch anyone go through it or check the live apps, so it only shows where things could go wrong.", to: "s-journey", toLabel: "Journey today"
  }
];

const metrics = [
  { id: "Metric 1", role: "North Star", kind: "Lagging", dir: "down", t: "Disputes on AutoPay debits, per 10,000 active AutoPays" },
  { id: "Metric 2", role: "Input metric", kind: "Leading", dir: "up", t: "Stops where the person also deals with the plan within 7 days, by opening Youtube or saying they've cancelled there" },
  { id: "Metric 3", role: "Input metric", kind: "Leading", dir: "up", t: "Debit receipts where the person opened the AutoPay within 24 hours" },
  { id: "Metric 4", role: "Context metric", kind: "", dir: "watch", t: "Trial approvals where the charge dates were on screen at the PIN" }
];

const DIR_ART: Record<string, ReactNode> = {
  down: <path d="M12 4v16M5.5 13.5 12 20l6.5-6.5" />,
  up: <path d="M12 20V4M5.5 10.5 12 4l6.5 6.5" />,
  watch: <path d="M4 13.5c2.4-4.4 5.2-4.4 8-1.5s5.6 2.9 8-1.5" />
};
const DIR_LABEL: Record<string, string> = { down: "Should go down", up: "Should go up", watch: "Watched for context" };

/* ---------- the problem, and what has to be true: a line each, detail folded ---------- */

const frame: { art: ArtKey; k: string; d: string; full: string }[] = [
  {
    art: "who", k: "Who it's for", d: "Anyone with an AutoPay in PhonePe, from a forgotten trial to a loan EMI",
    full: "Anyone managing a UPI AutoPay in PhonePe: a trial they forgot about, a monthly subscription, or a SIP, insurance premium or loan EMI they must not stop by mistake."
  },
  {
    art: "job", k: "Job to be done", d: "See what I agreed to, and stop the right thing",
    full: "“When a charge I didn't expect shows up, I want to see what I agreed to and stop the right thing, so I'm never charged again for something I thought I'd cancelled.”"
  },
  {
    art: "question", k: "Design question", d: "How might we show the real charge before the PIN, and what a stop really stops?",
    full: "How might we show what an AutoPay will really charge before the PIN, and say honestly what a stop changes and what it doesn't?"
  },
  {
    art: "why", k: "Why it matters", d: "A trial that quietly turns paid is a known dark pattern",
    full: "A trial that quietly rolls into a paid plan is what designers call “forced continuity”, a known dark pattern. The answer here isn't blocking trials. It's making the charge and the stop easy to read."
  }
];

type Point = { art: ArtKey; t: string; d: string; hyp?: boolean };
const dependencies: Point[] = [
  { art: "link", t: "The bank's record, and a deep link", d: "So screen 6 opens GPay at the right AutoPay" },
  { art: "apps", t: "NPCI's view across apps", d: "Without it, an AutoPay made in GPay doesn't appear in PhonePe at all" },
  { art: "confirm", t: "A quick revoke confirmation", d: "Payments stopped only appears after the bank confirms" },
  { art: "schedule", t: "A scheduler for Stop when the trial ends", d: "As far as I know UPI has no future-dated revoke", hyp: true }
];
const risks: Point[] = [
  { art: "hurry", t: "An SIP or premium stopped in a hurry", d: "The lock chips and the guardrail exist for this" },
  { art: "merchants", t: "Merchants push back", d: "They lose trial conversions under decisions 1 and 3" },
  { art: "fails", t: "A scheduled stop fails", d: "The person is charged after being told they wouldn't be. That's why the option is held back" },
  { art: "moves", t: "Screen 6 looks dated", d: "It will once moving between apps ships. The later version is ready" }
];
function Points({ items }: { items: Point[] }) {
  return (
    <ul className="ap-points">
      {items.map((p) => (
        <li key={p.t}>
          <ApArt k={p.art} />
          <div>
            <p className="ap-points__t">{p.t}</p>
            <p className="ap-points__d">{p.d} {p.hyp && <Tag k="hyp">Hypothesis</Tag>}</p>
          </div>
        </li>
      ))}
    </ul>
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
          <div className="cs-meta__col"><span className="cs-meta__k">Skills</span><span className="cs-meta__v">Product thinking · System thinking · UX writing · Decision records</span></div>
        </div>

        <QuoteStrip />

        {/* 01 — Problem and scope */}
        <section className="cs-sec" id="s-overview">
          <p className="cs-eyebrow">Problem and scope</p>
          <h2 className="cs-h2">People can&apos;t tell what an AutoPay will charge, or whether stopping it worked</h2>
          <p className="cs-lead ap-problem__s">
            A ₹1 or ₹2 trial becomes ₹699 a month, and stopping it can leave the plan running. <Tag k="hyp">Hypothesis</Tag>
          </p>

          <div className="ap-prob">
            <figure className="ap-prob__f">
              <div className="ap-prob__art">
                <p className="ap-prob__amt"><b>₹2</b>Trial, today</p>
                <span className="ap-prob__gap"><i>When?</i></span>
                <p className="ap-prob__amt ap-prob__amt--big"><b>₹699</b>Every month</p>
              </div>
              <figcaption><b>Approving</b> The screen shows the cap, not when the real charge starts</figcaption>
            </figure>
            <figure className="ap-prob__f">
              <div className="ap-prob__art ap-prob__art--two">
                <p className="ap-prob__rec ap-prob__rec--ok"><span>Bank&apos;s permission</span><b>Stopped</b></p>
                <p className="ap-prob__rec ap-prob__rec--open"><span>Merchant&apos;s plan</span><b>May still bill</b></p>
              </div>
              <figcaption><b>Stopping</b> The app reports the first and says nothing about the second</figcaption>
            </figure>
          </div>

          <More label="The problem in depth">
            <p>
              A UPI AutoPay often starts as a ₹1 or ₹2 trial and becomes ₹699 a month, in one complaint on the same day.
              The approval screen shows the cap, not when the real charge starts. And when people stop it, the app
              revokes the bank&apos;s permission but says nothing about the merchant&apos;s plan, so many believe
              they&apos;ve cancelled when the plan can still bill them. <Tag k="hyp">Hypothesis</Tag>
            </p>
          </More>

          <Film />

          <div className="ap-frame" id="ap-depth">
            {frame.map((f) => (
              <div key={f.k} className="ap-frame__c">
                <ApArt k={f.art} />
                <div>
                  <p className="ap-frame__k">{f.k}</p>
                  <p className="ap-frame__d">{f.d}</p>
                  <More label="In depth"><p>{f.full}</p></More>
                </div>
              </div>
            ))}
          </div>

          <h3 className="cs-h3">Four jobs the person does alone</h3>

          <ol className="ap-jobs">
            {jobs.map((j, i) => (
              <li key={j.t} className="ap-card ap-job">
                <p className="ap-job__t">{j.t}</p>
                <p className="ap-job__d">{j.d}</p>
                <div className="ap-job__foot">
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
              <li><b>What they agreed to.</b> A ₹1 or ₹2 trial becomes ₹699 a month, and in one September 2026 complaint the ₹699 went out the same day. Approval screens tend to show the cap, not when the real charge starts. <Tag k="hyp">Hypothesis</Tag></li>
              <li><b>Which thing to stop.</b> The bank holds the permission to debit. The merchant holds the plan. Revoking the first leaves the second running, and many people believe deleting the merchant&apos;s app ends both.</li>
              <li><b>Where it can be changed.</b> Only in the app that created the mandate. NPCI asked for a view across apps by December 2025, but reports in mid-2026 still described it as being built.</li>
              <li><b>What happened afterwards.</b> After a revoke, apps usually report the AutoPay as cancelled. Nothing says whether the plan is still running or whether the merchant can bill some other way. <Tag k="hyp">Hypothesis</Tag></li>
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
                      <span>{it.t}</span>{" "}
                      {"hyp" in it && it.hyp && <Tag k="hyp">Hypothesis</Tag>}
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
            </div>
            <InViewOnce className="ap-card ap-bars">
              <p className="ap-bars__k">E-mandate debits at the top ten banks, May</p>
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
          <p className="cs-eyebrow">Evidence</p>
          <h2 className="cs-h2">What the rules say, and what they leave open</h2>
          <p className="cs-lead">
            Fifteen sources sit behind this page, and there are four questions the rules don&apos;t answer. Open it if you
            want the depth.
          </p>

          <More wide label="See the evidence and where the rules go quiet">

          <div className="ap-ev">
            <div className="ap-ev__group">
              <p className="ap-ev__head"><Tag k="fact">6</Tag> Rules and product docs</p>
              <ul className="ap-ev__list">
                {evidence.filter((e) => FACT.has(e.id)).map((e) => (
                  <li key={e.id}><span className="ap-ev__t">{e.t}</span><span className="ap-ev__src">{e.src}</span></li>
                ))}
              </ul>
            </div>
            <div className="ap-ev__group">
              <p className="ap-ev__head"><Tag k="rep">9</Tag> Reported, not verified</p>
              <ul className="ap-ev__list">
                {evidence.filter((e) => !FACT.has(e.id)).map((e) => (
                  <li key={e.id}><span className="ap-ev__t">{e.t}</span><span className="ap-ev__src">{e.src}</span></li>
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
                </div>
              </div>
            ))}
          </div>
          <p className="cs-note">I haven&apos;t read OC-223 itself. Where it and the newer reports disagree on timing, the screens follow the reports.</p>
          </More>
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
                  {s.hyp && <span className="ap-tags"><Tag k="hyp">Hypothesis</Tag></span>}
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
            <details className="ap-card ap-fold">
              <summary>What the four failures share</summary>
              <p>The person isn&apos;t careless at any step. Each failure happens when the bank or the app already held the missing fact (the start date, who holds the permission, which AutoPay a debit came from, whether the plan has ended) and didn&apos;t show it.</p>
            </details>
            <details className="ap-card ap-fold">
              <summary>What would change this map</summary>
              <p>Watching six to eight people who had a surprise trial debit go through their own UPI app. Step 4 is the weakest guess: how many people read the bank&apos;s SMS decides how much the redesign&apos;s reminder is worth.</p>
            </details>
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
                  <div className="ap-node ap-node--app"><p className="ap-node__t">UPI app (PhonePe)</p><p className="ap-node__d">Shows mandates, takes the PIN. Changes only its own</p></div>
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
                  <p className="ap-whys__a">{w.a}</p>
                </li>
              ))}
            </ol>
            <p className="ap-whys__so">So the design has to show both records, and be honest about the one the app can&apos;t see</p>
          </div>

          <More label="What this means for the design">
            <p>Whether money leaves depends on two records: the mandate, held by the bank under NPCI&apos;s rules, and the plan, held by the merchant. They have different owners and are stopped in different places. The UPI app can read and change the mandate, and only if it created it. It can&apos;t see the plan at all. All four failures in the journey sit in that gap, and the work in progress doesn&apos;t close it.</p>
          </More>
        </section>

        {/* 06 — Decisions */}
        <section className="cs-sec" id="s-decisions">
          <p className="cs-eyebrow">Decisions, reasons and trade-offs</p>
          <h2 className="cs-h2">Seven decisions, and what each one costs</h2>
          <ul className="ap-dkey" aria-label="Key">
            <li><b className="ap-sign ap-sign--plus" aria-hidden>+</b><span className="ap-dkey__k">For the person</span><span className="ap-dkey__s">What gets easier for them</span></li>
            <li><b className="ap-sign ap-sign--biz" aria-hidden>₹</b><span className="ap-dkey__k">For the business</span><span className="ap-dkey__s">Why PhonePe gains from it</span></li>
            <li><b className="ap-sign ap-sign--cost" aria-hidden>−</b><span className="ap-dkey__k">What it costs</span><span className="ap-dkey__s">What the decision gives up</span></li>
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
                  {(d.hyp || d.fact) && (
                    <span className="ap-tags">
                      {d.hyp && <Tag k="hyp">Hypothesis</Tag>}
                      {d.fact && <Tag k="fact">Fact</Tag>}
                    </span>
                  )}
                </details>
              </article>
            ))}
            <article className="ap-card ap-dec ap-dec--dropped">
              <p className="ap-dec__k">Considered and dropped</p>
              <ul className="ap-dropped">
                <li><s>A Stop everything button</s><span>Makes stopping an SIP by accident too easy</span></li>
                <li><s>Marking the plan cancelled on return from Youtube</s><span>The app has no way to know</span></li>
                <li><s>Move it to PhonePe on screen 6, now</s><span>Moving between apps isn&apos;t confirmed live</span></li>
              </ul>
            </article>
          </div>
        </section>

        {/* 07 — Final screens — exactly as designed, in their sequence */}
        <section className="cs-sec" id="s-screens">
          <p className="cs-eyebrow">Final screens</p>
          <h2 className="cs-h2">Eight screens on one board</h2>
          <p className="cs-lead">Follow the arrows from approving an AutoPay to stopping it. The notes say why each part is there.</p>

          <ScreensBoard />

          <More label="Every design note in full, with its evidence" wide>
          <div className="ap-stage">
            {screens.map((s) => (
              <figure key={s.id} className="ap-stage__item">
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
          </More>
        </section>

        {/* 08 — Core flows */}
        <section className="cs-sec" id="s-flow">
          <p className="cs-eyebrow">Core flows</p>
          <h2 className="cs-h2">Act on the mandate, be honest about the plan</h2>
          <p className="cs-lead">
            PhonePe acts on mandates it created, says plainly what it can&apos;t see, and when another app or a bank
            has to act, sends the person there with the reference they&apos;ll need.
          </p>

          {/* the solution, moving: the final screens wired together and recorded */}
          <ProtoFlow
            base="autopay" tone="pay" id="approve-to-stop"
            title="From a ₹2 trial to stopping it for real"
            lead="The main path, from approving to a stop that says what it did."
            label="Walkthrough of the AutoPay screens: approving a trial, scrolling the AutoPay list, opening Youtube, the stop sheet with its options, then Payments stopped"
            notes={[
              { t: "The real charge comes first", d: "₹2 today, then ₹699 every month from 12 December, all before the PIN." },
              { t: "Sorted by what happens next", d: "Trials about to convert sit on top. SIPs, insurance and EMIs carry a lock." },
              { t: "Each option says what it stops", d: "The payments, the plan as well, or only when the trial ends." },
              { t: "Two honest lines", d: "The bank’s part is done. The Youtube plan may still be running." }
            ]}
          />
          <ProtoFlow
            base="autopay" tone="pay" id="from-a-receipt"
            title="From an unexpected debit to the AutoPay behind it"
            lead="For the person who only notices when the money leaves."
            label="Walkthrough of the AutoPay screens: a ₹699 receipt marked paid automatically, then the stop sheet opened from it"
            notes={[
              { t: "The debit explains itself", d: "Paid automatically, from an AutoPay approved on 12 November." },
              { t: "One tap to the source", d: "See or stop this AutoPay opens the right one, with no searching." },
              { t: "Every option in view", d: "Stop, stop and cancel, wait for the trial to end, or pause. Any change still needs the UPI PIN." }
            ]}
          />
          <ProtoFlow
            base="autopay" tone="pay" id="another-app-or-bank"
            title="When GPay or a bank has to act"
            lead="PhonePe can’t change these, so it says who can and hands over what they’ll ask for."
            label="Walkthrough of the AutoPay screens: an Astrotalk AutoPay managed in GPay, coming back to a sheet that asks if it worked, then a Spotify AutoPay on a closed bank account"
            notes={[
              { t: "Managed in GPay", d: "Only the app that created an AutoPay can change it, so the button opens GPay." },
              { t: "It asks, then checks", d: "On the way back it asks what happened and reads the bank’s record. It doesn’t assume." },
              { t: "A closed account isn’t a dead end", d: "The bank can still stop it. The screen names the bank and gives the reference." }
            ]}
          />
          <h3 className="cs-h3">How the screens connect</h3>

          <div className="ap-flow">
            <FlowMap />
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
          <p className="cs-note">Later version: once moving between apps is live, screen 6 can offer Move it to PhonePe instead of the trip to GPay.</p>
        </section>

        {/* 09 — Constraints */}
        <section className="cs-sec" id="s-constraints">
          <p className="cs-eyebrow">Constraints</p>
          <h2 className="cs-h2">What I couldn&apos;t change, and what I did about it</h2>
          <p className="cs-lead">The first four come with UPI AutoPay. The last two are about how I worked.</p>

          <div className="ap-cons">
            <div className="ap-cons__cols" aria-hidden="true"><span>The limit</span><span>What I did</span></div>
            <ul className="ap-cons__list">
              {constraints.map((c) => (
                <li key={c.t} className="ap-cons__row">
                  <ApArt k={c.art} />
                  <div className="ap-cons__limit">
                    <p className="ap-cons__who">{c.who}{c.k && <Tag k={c.k}>{KIND_LABEL[c.k]}</Tag>}</p>
                    <p className="ap-cons__t">{c.t}</p>
                  </div>
                  <div className="ap-cons__did">
                    <p className="ap-cons__d"><span className="ap-cons__l">What I did</span>{c.d}</p>
                    <a className="ap-cons__to" href={`#${c.to}`}>{c.toLabel}</a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 10 — Before and after */}
        <section className="cs-sec" id="s-before-after">
          <p className="cs-eyebrow">Before and after</p>
          <h2 className="cs-h2">From one Cancel button to two honest lines</h2>

          <div className="ap-ba">
            <figure className="ap-ba__c">
              <figcaption className="ap-ba__k">Before · a typical flow today</figcaption>
              <div className="cs-plate ap-ba__shot ap-ba__shot--before">
                <img
                  src="/case/autopay/before-today.png"
                  alt="A typical AutoPay screen today: a list of three active mandates, a Cancel this AutoPay dialog that says you won't be charged in future, and a toast saying AutoPay cancelled successfully"
                  width={340} height={651} loading="lazy" decoding="async"
                />
              </div>
            </figure>
            <figure className="ap-ba__c ap-ba__c--after">
              <figcaption className="ap-ba__k">After · screen 3</figcaption>
              <div className="cs-plate ap-ba__shot"><img src="/case/autopay/screen-3.webp" alt={screens[2].alt} width={1170} height={3000} loading="lazy" decoding="async" /></div>
            </figure>
            <figure className="ap-ba__c ap-ba__c--after">
              <figcaption className="ap-ba__k">After · screen 4</figcaption>
              <div className="cs-plate ap-ba__shot"><img src="/case/autopay/screen-4.webp" alt={screens[3].alt} width={1170} height={2760} loading="lazy" decoding="async" /></div>
            </figure>
          </div>
          <p className="cs-note">The before is a composite drawn from public help pages, not a screenshot of any one app.</p>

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
          <p className="cs-note">You won&apos;t be charged in future is a promise the app can&apos;t keep for the merchant&apos;s side.</p>
        </section>

        {/* 11 — Measuring impact */}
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
                <div className="ap-metric__head">
                  <span className="ap-tag ap-tag--id">{m.id}</span>
                  <p className="ap-metric__role"><b>{m.role}</b>{m.kind}</p>
                </div>
                <svg className="ap-metric__dir" viewBox="0 0 24 24" role="img" aria-label={DIR_LABEL[m.dir]}>{DIR_ART[m.dir]}</svg>
                <p className="ap-metric__t">{m.t}</p>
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

        {/* 12 — Risks and next research */}
        <section className="cs-sec" id="s-next">
          <p className="cs-eyebrow">Dependencies, risks and what to research next</p>
          <h2 className="cs-h2">What has to be true, and what I&apos;d check first</h2>

          <h3 className="cs-h3">Dependencies</h3>
          <Points items={dependencies} />

          <h3 className="cs-h3">Risks</h3>
          <Points items={risks} />

          <h3 className="cs-h3">Open questions</h3>
          <ol className="ap-open">
            <li><b>1</b> When does moving between apps go live, and can an app revoke a mandate it didn&apos;t create?</li>
            <li><b>2</b> Do people read may still be running the way it&apos;s meant?</li>
            <li><b>3</b> Does a reminder three days before a trial converts prevent more surprise debits than the bank&apos;s 24-hour notice alone?</li>
            <li><b>4</b> What share of AutoPay disputes come from people who thought they had already cancelled?</li>
          </ol>

          <p className="cs-note ap-credit">
            Unofficial student concept. Not affiliated with or endorsed by PhonePe, Google Pay, NPCI or any merchant
            or bank named. The before flow is a composite; the after screens are my designs.
          </p>
        </section>
      </div>
    </CaseStudyLayout>
  );
}
