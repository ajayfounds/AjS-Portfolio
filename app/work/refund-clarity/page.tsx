import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Source_Serif_4, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import CaseStudyLayout, { type Toc } from "@/components/CaseStudyLayout";

export const metadata: Metadata = {
  title: "Refund Clarity — late-train refunds for IRCTC · Ajay Srivastava",
  description:
    "Independent concept. Cancelled trains got fixed this year, late ones didn't. On a late ticket, cancelling becomes the claim: three decisions become one tap."
};

// The page wears the case-study boards' own type: Source Serif 4 for headlines,
// IBM Plex Sans for reading, IBM Plex Mono for figures and source notes.
const serif = Source_Serif_4({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--font-rc-serif", display: "swap" });
const sans = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-rc-sans", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--font-rc-mono", display: "swap" });

// The rust the boards use for decisions and the one highlighted card.
const ACCENT = "#A4410E";
const DIR = "/case/irctc";

const TOC: Toc[] = [
  { id: "s-problem", num: "01", label: "The problem" },
  { id: "s-evidence", num: "02", label: "What the evidence says" },
  { id: "s-journey", num: "03", label: "Today's refund journey" },
  { id: "s-why", num: "04", label: "Why it happens" },
  { id: "s-concept", num: "05", label: "The concept" },
  { id: "s-decisions", num: "06", label: "Decisions" },
  { id: "s-before-after", num: "07", label: "Before and after" },
  { id: "s-measuring", num: "08", label: "Measuring it" },
  { id: "s-risks", num: "09", label: "Risks and next research" },
  { id: "s-screens", num: "10", label: "Final screens" }
];

/* ---------- small pieces ---------- */

// a source note, in the boards' mono: "fact, E4"
const Src = ({ children }: { children: ReactNode }) => <span className="irc-src">{children}</span>;

type IconName = "search" | "fork" | "clock" | "code" | "check" | "gavel" | "chat" | "arrow";
const ICON: Record<IconName, ReactNode> = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  fork: <><path d="M6 3v6a4 4 0 0 0 4 4h8" /><path d="m15 9 4 4-4 4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  code: <><path d="m9 7-5 5 5 5" /><path d="m15 7 5 5-5 5" /></>,
  check: <path d="m5 12 5 5 9-10" />,
  gavel: <><path d="m14 5 5 5" /><path d="m11 8 5 5" /><path d="m12.5 6.5-6 6" /><path d="M4 20 11 13" /></>,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  arrow: <><path d="M4 12h15" /><path d="m14 7 5 5-5 5" /></>
};
const Icon = ({ name, className }: { name: IconName; className?: string }) => (
  <svg className={`irc-ico ${className ?? ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ICON[name]}
  </svg>
);

const v = (o: Record<string, string | number>) => o as CSSProperties;

/* ---------- content, from the v4 and v3 boards ---------- */

const alone: { icon: IconName; t: string; d: string; s: string }[] = [
  { icon: "search", t: "Work out if you qualify", d: "3+ hours late at your own boarding station? The rule is in a PDF, the delay in another app", s: "fact, E1" },
  { icon: "fork", t: "Pick a button, then a reason", d: "Cancel ticket or File TDR, then 1 of 17 reasons, four of them near-identical", s: "E1, E9, guides" },
  { icon: "clock", t: "Watch the right clock", d: "Each reason counts its deadline from something different. Nothing counts down", s: "E1, E13" },
  { icon: "code", t: "Decode the answer", d: "“EDR REPUDIATE”, weeks later, with no public glossary", s: "E7, E14" }
];

const notes = [
  ["fact", "an official or primary source"],
  ["reported", "one passenger's own account"],
  ["interpretation", "my reading of the evidence"],
  ["assumption", "a number I picked to model with"],
  ["hypothesis", "a design bet that needs a test"]
];

const moments: { d: string; t: string; s: string; src: string; tone: "rule" | "harm" | "fixed" | "now" }[] = [
  { d: "16 Jan", t: "New cancel slabs", s: "2 new train types only", src: "fact, E3", tone: "rule" },
  { d: "24 Mar", t: "TDR “removed”", s: "refund upon cancellation", src: "fact, E4", tone: "rule" },
  { d: "Apr to Jul", t: "Rejections go on", s: "EDR REPUDIATE, diverted train", src: "reported", tone: "harm" },
  { d: "12 Aug", t: "Cancelled trains fixed", s: "auto refund for e-tickets", src: "fact, E17", tone: "fixed" },
  { d: "30 Oct", t: "₹3,100 order", s: "over an unexplained ₹1", src: "fact, E8", tone: "harm" },
  { d: "5 Nov", t: "IRCTC: file a TDR", s: "before actual departure", src: "fact, X reply", tone: "now" }
];

const answers: { who: string; a: string; tone?: "rust" | "red" }[] = [
  { who: "Railway minister · 24 Mar", a: "No TDR needed" },
  { who: "IRCTC on X · 5 Nov", a: "TDR before departure", tone: "rust" },
  { who: "Rules PDF · Jan file", a: "Old 48, 12, 4 h slabs" },
  { who: "Refund guides · Nov 2026", a: "Cancel? TDR? 72 h?", tone: "red" }
];

const cases: { court?: boolean; t: string; d: string; e: string }[] = [
  { court: true, t: "₹10,000 order", d: "split family, EDR REPUDIATE", e: "E7" },
  { court: true, t: "₹3,100 order", d: "₹1 short, no reason", e: "E8" },
  { t: "Wrong reason", d: "diverted vs cut short", e: "E9" },
  { t: "Can't cancel", d: "after a rejected TDR", e: "E10" },
  { t: "Bad advice", d: "from customer care", e: "E11" },
  { t: "Filed too early", d: "2.3 h, under the limit", e: "E12" },
  { t: "Filed too late", d: "after the train left", e: "E13" },
  { t: "“You travelled”", d: "but they didn't board", e: "New" }
];

const solid: { t: string; v: string; w: number; tone: "ink" | "rust" | "red" }[] = [
  { t: "The rules and how badly they bite", v: "Strong", w: 85, tone: "ink" },
  { t: "What the live app shows", v: "Not audited", w: 15, tone: "rust" },
  { t: "How often it happens", v: "Weak", w: 20, tone: "red" }
];

// journey: col places each card on the 5-column board; the second row reads right to left
type JNode = { n: string; t: string; d: string; decision?: boolean; escalate?: boolean };
type JNote = { t: string; s: string; hyp?: boolean };
const journey: { col: number; top: boolean; node: JNode; note: JNote }[] = [
  { col: 1, top: true, node: { n: "1", t: "Hears it's late", d: "From NTES, 139, a station board, or not at all" }, note: { t: "No alert is pushed", s: "hypothesis", hyp: true } },
  { col: 2, top: true, node: { n: "2", t: "Travel or not?", d: "Delay, the 3-hour rule and a moving deadline sit in three places", decision: true }, note: { t: "Can't see the threshold", s: "E12, E13" } },
  { col: 3, top: true, node: { n: "3", t: "Cancel, or File TDR?", d: "After the chart, only the TDR pays in full" }, note: { t: "Guides disagree", s: "IRCTC on X, 5 Nov" } },
  { col: 4, top: true, node: { n: "4", t: "Which of 17 reasons?", d: "Nothing pre-selected, nothing ruled out", decision: true }, note: { t: "Wrong reason, rejected", s: "E9" } },
  { col: 5, top: true, node: { n: "5", t: "Ticks each passenger", d: "By hand. The app could know this" }, note: { t: "Miss one, group fails", s: "rule 3(b)" } },
  { col: 5, top: false, node: { n: "6", t: "Confirms, sees no amount", d: "Gets a PNR, a reference and “TDR Status”" }, note: { t: "No refund amount shown", s: "hypothesis", hyp: true } },
  { col: 4, top: false, node: { n: "7", t: "Waits for the zone", d: "The zone where the train ends decides" }, note: { t: "7 to 45+ days", s: "reported, secondary" } },
  { col: 3, top: false, node: { n: "8", t: "Gets a code", d: "EDR REPUDIATED, or money with no breakdown" }, note: { t: "No reason, no rule", s: "E7, E14" } },
  { col: 2, top: false, node: { n: "9", t: "What now?", d: "Nothing on the outcome points to a next step", decision: true }, note: { t: "Wrong advice", s: "E11" } },
  { col: 1, top: false, node: { n: "", t: "Escalates", d: "e-Query, 14646, Rail Madad 139, X, 1915, a consumer commission", escalate: true }, note: { t: "Cancel blocked, fare lost", s: "E10" } }
];

const whys: { k: string; v: string; last?: boolean }[] = [
  { k: "Refund lost", v: "TDR rejected" },
  { k: "Why?", v: "Filed under 3 h, or too late" },
  { k: "Why?", v: "Threshold and deadline hidden" },
  { k: "Why?", v: "Zone decides afterwards" },
  { k: "Why?", v: "Four bodies, four parts" },
  { k: "Why unfixed?", v: "It's nobody's KPI", last: true }
];

const symptoms = [
  ["Wrong reason picked", "The passenger classifies what the system could classify. E9, the 17 reasons", "High"],
  ["Late or hopeless filing", "The deadline and threshold are hidden when they decide. E12, E13", "High"],
  ["An outcome nobody can read", "An internal code is shown and no reason is passed on. E7, E14", "High"],
  ["Bad advice from support", "The rules are too complex for front-line staff too. E11", "Medium"],
  ["A dead end after rejection", "TDR and cancel states weren't designed together. E10", "Medium, 1 report"],
  ["Nobody fixes it", "The decision owner isn't the interface owner. Structure", "Medium, a reading"],
  ["A TDR after TDRs were “removed”", "The announcement covered cancellation refunds. A late-train claim still needs a zone to decide. IRCTC on X, 5 Nov", "Medium, a reading"]
];

// concept flow: every disrupted PNR lands in exactly one state
const lanes: { state: [string, string]; act: [string, string]; end: [string, string]; tone: "fixed" | "act" | "plain"; endHyp?: boolean; tap?: boolean }[] = [
  { state: ["Nothing to do", "amount and date"], act: ["Refund issues automatically", ""], end: ["Credited", "amount, date and account"], tone: "fixed" },
  { state: ["Act before a time", "amount, countdown and clock"], act: ["Don't travel, one tap", "cancels and claims at once, reason chosen"], end: ["Outcome in plain words", "reason, rule, amount and next step"], tone: "act", tap: true },
  { state: ["Not eligible yet", "the live delay against 3 hours"], act: ["Remind me, or file anyway", "with a warning that says the likely result"], end: ["Alert at the 3-hour mark", "flips the card to Act before, phase 2"], tone: "plain", endHyp: true },
  { state: ["Not eligible", "the rule in one line"], act: ["Got it, or see the rule", ""], end: ["", ""], tone: "plain" }
];

const phases: { k: string; t: string; d: string; later?: boolean }[] = [
  { k: "Phase 0", t: "Outcome dictionary", d: "First, record what the live app shows today. Then a copy change on the existing status screens, behind a flag, which tests whether zones can send a reason" },
  { k: "Phase 1", t: "The card, one zone", d: "Late trains and split families. Shadow mode first: states are worked out but not shown, and compared with zone decisions for four weeks" },
  { k: "Phase 2", t: "Wider, plus the alert", d: "Shown to a share of users, then the 3-hour alert as an A/B test. Can roll back zone by zone" },
  { k: "Later", t: "Automatic refunds for no-shows", d: "No claim at all when chart and TTE data prove the passenger didn't travel. Needs a Railway Board policy change", later: true }
];

const decisions: { id: string; t: string; plus: string; minus: string; first?: boolean; screens: string }[] = [
  { id: "D1", t: "Show the state on the ticket", plus: "No guessing if you qualify", minus: "Needs a rules service", first: true, screens: "3.01, 3.06, 3.10" },
  { id: "D2", t: "One deadline, on the right clock", plus: "Stops late filing", minus: "Delay data can be wrong", first: true, screens: "3.01, 3.09" },
  { id: "D3", t: "Cancelling is the claim", plus: "No Cancel or TDR choice", minus: "The most engineering", first: true, screens: "3.01, 3.02, 3.09" },
  { id: "D4", t: "Outcomes in plain words", plus: "Fewer repeat contacts", minus: "Zones must send a reason", first: true, screens: "3.04, 3.05, 3.12" },
  { id: "D5", t: "Warn, never block", plus: "Edge cases still go through", minus: "Some will still lose", screens: "3.06, 3.07" },
  { id: "D6", t: "No dead ends", plus: "A way back after a rejection", minus: "Two systems in sync", first: true, screens: "3.03, 3.09" },
  { id: "D7", t: "Say when data is missing", plus: "No promises it can't keep", minus: "Back to today's work", screens: "3.01, 3.11" },
  { id: "D8", t: "Alert at 3 hours", plus: "Nobody misses the moment", minus: "Weakest evidence", screens: "3.08" },
  { id: "D9", t: "Dispute “you travelled”", plus: "See the record they used", minus: "Zones share TTE data", screens: "3.13" }
];

const decisionTable = [
  ["D1", "Work out the state and show it on the ticket", "They no longer have to decide whether they qualify. Recognition beats recall", "Fewer claims that can't win and fewer support contacts, using data Railways already has", "Needs a rules service and depends on how good the delay data is"],
  ["D2", "One deadline, on the right clock, with a data time", "Stops late filing. Minutes when under 2 hours, a clock time otherwise, never seconds", "Moves the main metric: rejections that could have been avoided", "Delay data can be wrong, so show the time it was read and honour claims made while eligible"],
  ["D3", "One action: on a late ticket, cancelling is the claim", "No choosing between Cancel ticket and File TDR, and no list of 17 reasons", "Does what the March announcement described, and cuts wrong-path and wrong-reason rejections", "Cancel has to read live delay and chart state across IRCTC and zone systems. The most engineering of the set"],
  ["D4", "Every outcome in plain words: reason, rule, amount, date, next step", "A status you can act on. The code stays, small, as a reference", "Fewer repeat contacts and commission cases like the ₹10,000 and ₹3,100 orders", "Needs a reason field from zones. Until then: a generic “not approved” and an appeal link"],
  ["D5", "Warn about claims that will fail, but never block them", "Prevents errors while keeping real edge cases fileable", "Less review work for zonal refund offices", "Some people will still file a claim that fails"],
  ["D6", "A claim never stops you cancelling", "There's a way back after a rejection. Withdrawing restores Cancel", "Avoids total-loss complaints like E10", "TDR and cancel states have to be designed together, across two systems"],
  ["D7", "Say so when the data is missing", "Shows the last known time and makes no promise it can't keep", "No promise the zone later breaks. A wrong state is worse than none", "In that moment the passenger is back to today's work"],
  ["D8", "Alert when the delay crosses 3 hours (phase 2, A/B)", "They don't have to catch the moment themselves", "Fewer missed refunds. Valid payouts go up, which is watched and not minimised", "The weakest evidence of the set. One alert per PNR per threshold"],
  ["D9", "Let them dispute a “you travelled” rejection", "They see the record the zone used and can challenge it directly", "Fewer escalations to Rail Madad and consumer commissions", "Zones have to share the chart or TTE record behind each rejection"]
];

const rice: { t: string; v: number; first?: boolean }[] = [
  { t: "Plain-language outcomes", v: 6.0, first: true },
  { t: "Refund state on the ticket", v: 3.6, first: true },
  { t: "Countdown", v: 2.4, first: true },
  { t: "Warn on hopeless claims", v: 1.6 },
  { t: "Threshold alert", v: 1.5 },
  { t: "No dead ends", v: 1.5, first: true },
  { t: "Itemised breakdown", v: 1.2 },
  { t: "Reason chosen, other segments", v: 1.1 }
];

const notChosen = [
  ["A better TDR form", "Still asks the passenger to classify, so it polishes the wrong step", "Don't"],
  ["An FAQ or chatbot", "Still asks them to reason it out, through one more channel", "Don't"],
  ["Paid refund guarantees", "Charging for clarity about money already owed is the wrong lesson for a public utility", "Don't copy"],
  ["Uploading a certificate", "Few people need it, and it's a policy question", "Later"],
  ["Automatic refunds for no-shows", "The right end state, but it needs policy, and TTE records can be disputed (E7)", "Vision"]
];

const tensions = [
  "More valid refunds cost the zones money. I'd present it as following rules that already exist.",
  "One-tap claims could make a false “didn't travel” claim easier, so the chart and TTE check stays after filing.",
  "Alerts can turn into noise. Send one only when a threshold is crossed, and only for PNRs that haven't boarded.",
  "Running data can be wrong. Show when it was read, and protect the passenger if it changes after they claim."
];

const compare = [
  ["Can I get money back?", "Works it out from NTES and a rules PDF", "The ticket says: Not travelling? Get ₹2,490 back"],
  ["Cancel, or file a TDR?", "Two buttons side by side. Guides disagree on which one pays", "One button on a late ticket. It cancels and files the right claim"],
  ["Which reason?", "Picks one of 17", "Chosen from the PNR and running status, and editable"],
  ["By when, and by which clock?", "Before actual departure, which keeps moving as the train runs later. Shown nowhere", "Claim until 14:20, expected departure from NDLS, with the time the data was read"],
  ["Who's included?", "Ticks passengers by hand", "Everyone is already ticked, and the group rule is explained"],
  ["How much?", "Unknown until the money lands, with no breakdown", "An estimate before you confirm, itemised on approval"],
  ["What did the answer mean?", "EDR REPUDIATE", "Not approved: the train left New Delhi 2 h 50 m late, under the 3-hour limit"],
  ["And if it's rejected?", "A dead end, and a TDR record can block cancelling", "A next step and an appeal route. A claim never blocks Cancel"],
  ["What if they say I travelled?", "A rejection with no way to see the record behind it", "The record they used, and a direct way to dispute it"]
];

const metrics: { t: string; d: string; key?: boolean; guard?: boolean }[] = [
  { t: "Avoidable rejections", d: "timing, threshold or wrong reason ÷ TDRs decided", key: true },
  { t: "Missed refunds", d: "owed money, never claimed. Nobody tracks this today" },
  { t: "Contacts and days to money", d: "per 1,000 disrupted PNRs" },
  { t: "Guardrail: false claims", d: "later found to have travelled", guard: true },
  { t: "Guardrail: Tatkal speed", d: "p95 booking latency", guard: true },
  { t: "Guardrail: valid payout", d: "watched, never minimised", guard: true }
];

const ranges: { t: string; mid: string; lo: string; hi: string; at: number; rust?: boolean }[] = [
  { t: "Support cost avoided", mid: "₹2.39 cr", lo: "₹0.19 cr cautious", hi: "₹14.85 cr hopeful", at: 16 },
  { t: "Extra money to passengers, at most", mid: "₹21.2 cr", lo: "₹2.9 cr cautious", hi: "₹92.8 cr hopeful", at: 23, rust: true }
];

const touches: [string, string, number][] = [
  ["Support cost: 14646, e-Query, email", "Yes, the main one", 4],
  ["Consumer commission cases like E7 and E8", "Yes", 3],
  ["Trust. IRCTC gets blamed even when a zone decided", "Yes", 3],
  ["Work for zonal refund offices", "Yes, for Railways", 3],
  ["Keeping users as RailOne and travel apps compete", "Plausible, unproven", 2],
  ["Revenue, since the fee is per ticket", "Weak", 1]
];

const model = [
  ["Online tickets a year", "53 crore", "53 crore", "53 crore", "fact: 14.53 lakh a day × 365, FY26"],
  ["Share of tickets that end in a TDR", "0.2%", "0.5%", "1.0%", "assumption"],
  ["Share of TDRs rejected", "15%", "20%", "25%", "assumption"],
  ["Rejections the design prevents", "30%", "50%", "70%", "assumption"],
  ["Contacts per prevented rejection, and cost per contact", "1.0 at ₹40", "1.5 at ₹60", "2.0 at ₹80", "assumption"],
  ["Average refund per prevented rejection", "₹600", "₹800", "₹1,000", "assumption"],
  ["TDRs a year", "10.6 lakh", "26.5 lakh", "53.0 lakh", "worked out"],
  ["Rejections prevented", "0.48 lakh", "2.65 lakh", "9.28 lakh", "worked out"],
  ["Support cost avoided", "₹0.19 cr", "₹2.39 cr", "₹14.85 cr", "worked out"],
  ["Extra money to passengers, at most", "₹2.9 cr", "₹21.2 cr", "₹92.8 cr", "worked out, if every prevented rejection was valid"]
];

const proof = [
  ["Now", "Record the live app on a late ticket"],
  ["Then", "6 people, 3 scenarios, today vs prototype"],
  ["Pilot", "One zone, 4 weeks of shadow mode"],
  ["Test", "A/B by PNR for 6 to 8 weeks, through fog season"]
];

// impact up the side, likelihood along the bottom, as placed on board 9
const matrix: { impact: "High" | "Medium" | "Low"; cells: [string, string][][] }[] = [
  { impact: "High", cells: [[["R7", "Load at Tatkal hour"]], [["R1", "Delay data wrong"]], [["R2", "No reason from zones"]]] },
  { impact: "Medium", cells: [[["R9", "Accessibility slips"]], [["R4", "More false claims"], ["R5", "Payouts look like overrun"], ["R6", "Copy reads as a promise"]], [["R3", "Rules change again"]]] },
  { impact: "Low", cells: [[], [["R8", "Too many alerts"]], []] }
];

const topRisks = [
  ["R2", "Zones won't send a reason", "Ship a generic “not approved” with an appeal link, then make the reason feed a phase 1 dependency"],
  ["R1", "Delay data is wrong or late", "Show when it was read, run shadow mode first, and honour any claim made while the app said eligible"],
  ["R7", "Extra load at Tatkal hour", "A cached, read-only state. Nothing is worked out on the booking path"]
];

const deps = [
  ["A shared rules service with one versioned table that drives app copy, support scripts and the PDF together", "CRIS"],
  ["A reason field from every zone on each rejection, as a fixed list of codes", "Zones, Railway Board"],
  ["Station-level delay from NTES with known accuracy and lag, and one owner for what “actual departure” means", "CRIS"],
  ["Live PNR, chart and linked-PNR state on the ticket screen", "PRS, e-ticketing"],
  ["A legal review of the copy so it informs without reading as a guarantee", "Legal"]
];

const unanswered = [
  "What the live app shows on a late ticket",
  "Whether a gazette notice backs “TDR removed”",
  "How often 3-hour delays hit booked PNRs",
  "Whether an alert leads to a claim"
];

const research = [
  ["Week 1", "Record the live app", "Rail Connect and RailOne, every reason and status string. Everything else waits on this"],
  ["Weeks 1 to 2", "6 to 8 interviews", "People with a late train, split booking, missed connection or rejected TDR in the last year"],
  ["Week 2", "A rules model", "A decision table run against every documented case. Each rejection should come out as “would have warned”"],
  ["Week 5", "Before and after test", "6 people, 3 scenarios, the recording against the prototype"]
];

const knockOn = [
  "Clearer refund promises may make people book waitlisted tickets more freely.",
  "If deciding not to travel gets easier, delayed trains may run with more empty berths.",
  "Contacts may go up at first while people check the new states. Judge it after six to eight weeks.",
  "If RailOne ships something like this first, a Rail Connect version will look like a copy."
];

/* ---------- final screens (v3) ---------- */

type Screen = { id: string; name: string; note: string };
const GROUPS: { title: string; screens: Screen[] }[] = [
  {
    title: "Main path: late train, one action, result",
    screens: [
      { id: "3-01", name: "Late ticket, one action", note: "D1, D2, D3. One button replaces Cancel ticket and File TDR on a late ticket. Today IRCTC still tells people to file a TDR before departure (X, 5 Nov 2026). The rule version sits under the deadline. Maths: 2 × ₹1,245 = ₹2,490, 10:40 + 3 h 40 m = 14:20." },
      { id: "3-02", name: "Don't travel: cancel and claim", note: "D3. Cancelling here is free and files the late-train claim for them, with the reason filled in from the PNR and running status. Nobody chooses between two buttons that look alike but pay differently." },
      { id: "3-03", name: "Cancelled, claim with the zone", note: "D4, D6. Says the ticket is cancelled and the claim is with the zone, roughly how long that takes, and how to withdraw. 7 to 45 days is a secondary figure: swap in zone data." },
      { id: "3-04", name: "Approved", note: "D4. Plain result, itemised. The ₹1 gap case (Kerala commission, 30 Oct 2026) is the reason the breakdown is shown. The original code stays small, for support." },
      { id: "3-05", name: "Not approved, under 3 hours", note: "D4. The cancel-anyway branch: the train left 2 h 50 m late. Reason, rule, the data used and a next step. Needs a reason field from zones (R2)." },
      { id: "3-13", name: "Not approved, records say you travelled", note: "D9. New in v3. A post-reform complaint says a TDR was rejected as 'passenger travelled' when they hadn't boarded. This shows the record used and gives a direct dispute. Needs zones to share the chart or TTE record." }
    ]
  },
  {
    title: "Branch: the delay is still under 3 hours",
    screens: [
      { id: "3-06", name: "Not eligible yet", note: "D5. Live delay against the threshold, 2 h 18 m of 3 h. Tell me is the main action. Cancelling now would cost the normal charge, so the screen says so." },
      { id: "3-07", name: "Cancelling anyway", note: "D5. Cancelling under 3 hours is an ordinary cancellation with an ordinary charge, not a late-train claim. The sheet shows that amount before they commit." },
      { id: "3-08", name: "The 3-hour alert (phase 2)", note: "D8, phase 2, A/B. One alert per PNR per threshold, only before boarding. Weakest evidence of the set. The SMS reaches people without the app." }
    ]
  },
  {
    title: "Other states: family, already automatic, missing data, the list",
    screens: [
      { id: "3-09", name: "Split family booking", note: "Split family. Its own clock: 30 minutes before scheduled departure, which doesn't move with a delay. All four start ticked. ₹60 clerkage per passenger is a placeholder. Claim button not wired." },
      { id: "3-10", name: "Cancelled train, already automatic", note: "Already solved today: cancelled trains are refunded on their own (12 Aug 2026). Kept as a state so people stop filing TDRs they don't need. No longer counted as a pain point." },
      { id: "3-11", name: "Running status unavailable", note: "D7. Last known time, no promise. Filing by hand still works from a short list. The passenger only falls back to today's work when the data is actually missing." },
      { id: "3-12", name: "Refunds list", note: "One list for cancellations, claims and failed payments, each with a sentence on where it stands. The way back into 3.03, 3.04 and 3.10." }
    ]
  }
];

const NOTE_H: Record<string, number> = {
  "3-01": 436, "3-02": 332, "3-03": 332, "3-04": 332, "3-05": 280, "3-13": 384,
  "3-06": 280, "3-07": 280, "3-08": 280, "3-09": 332, "3-10": 332, "3-11": 280, "3-12": 280
};

export default function RefundClarityCaseStudy() {
  return (
    <CaseStudyLayout toc={TOC} accent={ACCENT}>
      <div className={`irc ${serif.variable} ${sans.variable} ${mono.variable}`}>
        <section className="cs-hero cs-hero--video">
          <img
            className="cs-hero__video"
            src="/me/thumbnail_irctc.png"
            alt="Four screens from Refund Clarity's main path: late ticket, cancel and claim, claim with the zone, approved"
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
            <span className="cs-tag">Mobile · Rail</span>
          </div>
          <h1 className="cs-title__h">Refund Clarity: on a late ticket, cancelling becomes the claim</h1>
          <p className="cs-title__lead">
            Cancelled trains got fixed this year. Late ones didn&apos;t. A passenger whose train runs three hours late
            still has to work out the rule, pick the right button and reason, and beat a deadline that moves. Here the
            ticket works it out, and one tap cancels and claims.
          </p>
          <p className="irc-disclaim">
            Independent concept, not affiliated with IRCTC or Indian Railways. Research updated 22 Nov 2026. The ticket,
            train and PNR are made up.
          </p>
        </header>

        <div className="cs-meta">
          <div className="cs-meta__col"><span className="cs-meta__k">Role</span><span className="cs-meta__v">Product Designer</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Timeline</span><span className="cs-meta__v">Nov 2026</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Team</span><span className="cs-meta__v">Solo</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Skills</span><span className="cs-meta__v">Research · Service design · UX writing · Concept screens</span></div>
        </div>

        {/* ---------------- The problem ---------------- */}
        <section className="cs-sec" id="s-problem">
          <p className="cs-eyebrow">The problem</p>
          <h2 className="cs-h2">A late train still means filing a TDR</h2>

          <div className="irc-quotes">
            <figure className="irc-quote">
              <figcaption className="irc-quote__by">24 Mar 2026 · Railway minister</figcaption>
              <blockquote className="irc-quote__q">“TDR filing for e-tickets is removed”</blockquote>
              <Src>fact, E4</Src>
            </figure>
            <div className="irc-quotes__gap">
              <span className="irc-mono">8 months</span>
              <Icon name="arrow" />
            </div>
            <figure className="irc-quote irc-quote--now">
              <figcaption className="irc-quote__by">5 Nov 2026 · IRCTC on X</figcaption>
              <blockquote className="irc-quote__q">“File the TDR before the train actually leaves”</blockquote>
              <Src>fact, IRCTC reply on X</Src>
            </figure>
          </div>

          <div className="irc-case">
            <div className="irc-case__text">
              <p className="irc-label">The case followed through this page</p>
              <p className="irc-case__lead">
                At 11:52 the train is running <span className="irc-mono irc-rust">3 h 40 m</span> late. If neither of them
                travels, they&apos;re owed the full <span className="irc-mono">₹2,490</span>. As of November the official
                advice is still to file a TDR before it leaves.
              </p>
            </div>
            <div className="irc-slip" aria-label="Electronic reservation slip, made up for this case study">
              <div className="irc-slip__main">
                <p className="irc-slip__row irc-mono"><span>Electronic reservation slip</span><span>3A</span></p>
                <div>
                  <p className="irc-mono irc-slip__no">22417</p>
                  <p className="irc-slip__route">New Delhi to Lucknow</p>
                </div>
                <dl className="irc-slip__grid">
                  <div><dt>Departs NDLS</dt><dd className="irc-slip__big">10:40</dd></div>
                  <div><dt>Arrives LKO</dt><dd className="irc-slip__big">17:15</dd></div>
                  <div><dt>Date</dt><dd>Sat 19 Dec 2026</dd></div>
                  <div><dt>Passengers</dt><dd>2 adults, CNF</dd></div>
                </dl>
                <p className="irc-slip__fare"><span>Fare</span><span className="irc-mono">₹2,490</span></p>
              </div>
              <dl className="irc-slip__stub">
                <div><dt>PNR</dt><dd>482 7319065</dd></div>
                <div><dt>Coach</dt><dd>B3</dd></div>
                <div><dt>Berths</dt><dd>21, 24</dd></div>
              </dl>
            </div>
          </div>

          <p className="irc-label irc-label--top">What the passenger has to do alone</p>
          <ol className="irc-alone">
            {alone.map((a) => (
              <li key={a.t}>
                <Icon name={a.icon} className="irc-rust" />
                <p className="irc-alone__t">{a.t}</p>
                <p className="irc-alone__d">{a.d}</p>
                <Src>{a.s}</Src>
              </li>
            ))}
          </ol>

          <div className="irc-scope">
            <div className="irc-scope__c irc-scope__c--done">
              <p className="irc-scope__k"><Icon name="check" /> Already automatic</p>
              <p>Cancelled trains, dropped waitlists</p>
            </div>
            <div className="irc-scope__c irc-scope__c--here">
              <p className="irc-scope__k">This case study</p>
              <p>Late trains, diversions, split families</p>
            </div>
            <div className="irc-scope__c">
              <p className="irc-scope__k">Not here</p>
              <p>The rules, who decides, Tatkal, RailOne</p>
            </div>
          </div>

          <div className="irc-key">
            <p className="irc-key__k">Reading the source notes</p>
            <dl>
              {notes.map(([k, d]) => (
                <div key={k}><dt><Src>{k}</Src></dt><dd>{d}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------------- Evidence ---------------- */}
        <section className="cs-sec" id="s-evidence">
          <p className="cs-eyebrow">What the evidence says</p>
          <h2 className="cs-h2">Ask four sources, get four answers</h2>
          <p className="cs-lead">
            The March announcement said refunds would be “processed automatically upon cancellation”. That covers a
            passenger who cancels. It says nothing about a train that turns late after the chart, and that case still runs
            on a TDR filed before the train actually leaves.
          </p>

          <p className="irc-label irc-label--top">2026, in six moments</p>
          <ol className="irc-time">
            {moments.map((m) => (
              <li key={m.d} className={`irc-time__m irc-time__m--${m.tone}`}>
                <span className="irc-time__dot" aria-hidden="true" />
                <p className="irc-mono irc-time__d">{m.d}</p>
                <p className="irc-time__t">{m.t}</p>
                <p className="irc-time__s">{m.s}</p>
                <Src>{m.src}</Src>
              </li>
            ))}
          </ol>

          <p className="irc-label irc-label--top">Same question, four different answers</p>
          <div className="irc-answers">
            {answers.map((a) => (
              <div key={a.who} className="irc-answer">
                <p className="irc-answer__who">{a.who}</p>
                <p className={`irc-answer__a${a.tone ? ` irc-answer__a--${a.tone}` : ""}`}>{a.a}</p>
              </div>
            ))}
          </div>

          <div className="irc-label irc-label--top irc-label--split">
            <span>What happened to passengers</span>
            <span className="irc-legend">
              <span><Icon name="gavel" className="irc-rust" /> Court order</span>
              <span><Icon name="chat" /> One person&apos;s account</span>
            </span>
          </div>
          <ul className="irc-cases">
            {cases.map((c) => (
              <li key={c.e}>
                <Icon name={c.court ? "gavel" : "chat"} className={c.court ? "irc-rust" : "irc-muted"} />
                <div>
                  <p className="irc-cases__t">{c.t}</p>
                  <p className="irc-cases__d">{c.d}</p>
                </div>
                <span className="irc-mono irc-cases__e">{c.e}</span>
              </li>
            ))}
          </ul>

          <div className="irc-solid">
            <div>
              <p className="irc-label">How solid the case is</p>
              <ul className="irc-solid__bars">
                {solid.map((s) => (
                  <li key={s.t}>
                    <span>{s.t}</span>
                    <span className="irc-solid__track"><span className={`irc-solid__fill irc-solid__fill--${s.tone}`} style={{ width: `${s.w}%` }} /></span>
                    <span className="irc-strong">{s.v}</span>
                  </li>
                ))}
              </ul>
              <p className="irc-small">
                None of the 120 recent Play Store reviews in the sample mention TDR <Src>E16</Src>. The problem shows up in
                consumer courts and forums instead, so frequency is still unproven.
              </p>
            </div>
            <p className="irc-serif-note">Still live, but narrower: every refund that needs a decision after the chart</p>
          </div>
        </section>

        {/* ---------------- Journey ---------------- */}
        <section className="cs-sec" id="s-journey">
          <p className="cs-eyebrow">Today&apos;s refund journey</p>
          <h2 className="cs-h2">Nine steps, three of them guesses</h2>
          <p className="cs-lead">
            A 3A ticket on a train running 3+ hours late. IRCTC confirmed on 5 Nov 2026 that it still works this way.
          </p>

          <div className="irc-legend irc-legend--block">
            <span><i className="irc-sw irc-sw--decision" /> A decision left to the passenger</span>
            <span><i className="irc-sw irc-sw--fail" /> Where it breaks, documented</span>
            <span><i className="irc-sw irc-sw--hyp" /> Not checked on the live app</span>
          </div>

          <div className="irc-journey">
            {journey.map((j, i) => {
              const cls = j.node.decision ? " irc-j--decision" : j.node.escalate ? " irc-j--escalate" : "";
              return [
                <div
                  key={`note-${i}`}
                  className={`irc-j__note${j.top ? " irc-j__note--top" : ""}${j.note.hyp ? " irc-j__note--hyp" : ""}`}
                  style={v({ "--c": j.col, "--r": j.top ? 1 : 4, "--o": i * 2 + (j.top ? 0 : 1) })}
                >
                  <p>{j.note.t}</p>
                  <Src>{j.note.s}</Src>
                </div>,
                <div
                  key={`node-${i}`}
                  className={`irc-j${cls} ${j.top ? "irc-j--top" : "irc-j--bottom"}${j.col === 5 && j.top ? " irc-j--turn" : ""}`}
                  style={v({ "--c": j.col, "--r": j.top ? 2 : 3, "--o": i * 2 + (j.top ? 1 : 0) })}
                >
                  <p className="irc-j__t">{j.node.n && <span className="irc-mono irc-j__n">{j.node.n}</span>}{j.node.t}</p>
                  <p className="irc-j__d">{j.node.d}</p>
                </div>
              ];
            })}
          </div>

          <div className="irc-stats">
            <p><span className="irc-stat irc-rust">3</span><span>decisions made alone</span></p>
            <p><span className="irc-stat irc-rust">4</span><span>facts to hold at once</span></p>
            <p><span className="irc-stat irc-rust">0</span><span>links from a result to an appeal</span></p>
            <p className="irc-small">
              The four facts: the live delay, the 3-hour rule, a deadline that moves with the delay, and the reason that
              matches. The app could work out all four itself. Steps 3 to 7 come from IRCTC&apos;s published TDR steps, not
              from a screen recording.
            </p>
          </div>
        </section>

        {/* ---------------- Why ---------------- */}
        <section className="cs-sec" id="s-why">
          <p className="cs-eyebrow">Why it happens</p>
          <h2 className="cs-h2">The booking app doesn&apos;t decide refunds</h2>
          <p className="cs-lead">
            Four bodies each hold one part, and the passenger only sees the app. It sells the ticket and passes the claim on,
            but holds no eligibility logic, and what comes back to it is a code without a reason.{" "}
            <Src>fact, roles · interpretation, the rest</Src>
          </p>

          <div className="irc-sys" aria-label="Who holds which part of a refund">
            <div className="irc-sys__n irc-sys__n--src" style={v({ "--c": 3, "--r": 1 })}>
              <p className="irc-sys__t">CRIS</p><p>Live running data, ticketing</p>
            </div>
            <div className="irc-sys__n irc-sys__n--src" style={v({ "--c": 5, "--r": 1 })}>
              <p className="irc-sys__t">Railway Board</p><p>Writes the rules</p>
            </div>
            <div className="irc-sys__v" style={v({ "--c": 3, "--r": 2 })}><span>PNR, live delay</span></div>
            <div className="irc-sys__v" style={v({ "--c": 5, "--r": 2 })}><span>the rules</span></div>

            <div className="irc-sys__n irc-sys__n--you" style={v({ "--c": 1, "--r": 3 })}>
              <p className="irc-sys__t">Passenger</p><p>Sees the app, carries the risk</p>
            </div>
            <div className="irc-sys__h" style={v({ "--c": 2, "--r": 3 })}>
              <span className="irc-sys__go">files a claim</span>
              <span className="irc-sys__back">a code</span>
            </div>
            <div className="irc-sys__n irc-sys__n--dark" style={v({ "--c": 3, "--r": 3 })}>
              <p className="irc-sys__t">IRCTC</p><p>Sells, forwards, pays. Doesn&apos;t decide</p>
              <p className="irc-sys__in">Gets PNR and live delay from CRIS</p>
            </div>
            <div className="irc-sys__h" style={v({ "--c": 4, "--r": 3 })}>
              <span className="irc-sys__go">forwards the TDR</span>
              <span className="irc-sys__back">a code, no reason</span>
            </div>
            <div className="irc-sys__n irc-sys__n--dark" style={v({ "--c": 5, "--r": 3 })}>
              <p className="irc-sys__t">Zonal railway</p><p>Decides each claim, in the zone where the train ends</p>
              <p className="irc-sys__in">Applies the rules the Railway Board writes</p>
            </div>
          </div>
          <div className="irc-fail-card">
            <p className="irc-fail-card__t">Nobody is measured on whether the passenger got paid</p>
            <p>IRCTC credits what the zone approves, and the zones apply the rules correctly. Every body&apos;s own numbers can look fine. <Src>interpretation</Src></p>
          </div>

          <p className="irc-label irc-label--top">Asking why, for a rejected late-train claim <Src>E12, E13</Src></p>
          <ol className="irc-whys">
            {whys.map((w, i) => (
              <li key={i} className={w.last ? "is-last" : ""}>
                <span className="irc-whys__k">{w.k}</span>
                <span className="irc-whys__v">{w.v}</span>
              </li>
            ))}
          </ol>

          <details className="irc-more">
            <summary>What people see, and what probably causes it</summary>
            <div className="cs-tablewrap">
              <table className="irc-table">
                <thead><tr><th>Symptom</th><th>Probable cause</th><th>Confidence</th></tr></thead>
                <tbody>
                  {symptoms.map(([a, b, c]) => (
                    <tr key={a}><td className="irc-strong">{a}</td><td>{b}</td><td className="irc-muted">{c}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>

          <div className="irc-fixes">
            <p className="irc-serif-note">The March reform changed the announcement. It didn&apos;t change who decides a late-train claim</p>
            <div className="irc-fixes__list">
              <p className="irc-fix irc-fix--design"><Src>design fix</Src> Work it out for the passenger, and say it in plain words</p>
              <p className="irc-fix"><Src>owner fix</Src> One team owns the rules table. Every zone sends a reason</p>
            </div>
          </div>
        </section>

        {/* ---------------- Concept ---------------- */}
        <section className="cs-sec" id="s-concept">
          <p className="cs-eyebrow">The concept</p>
          <h2 className="cs-h2">On a late ticket, cancelling becomes the claim</h2>
          <p className="cs-lead">
            The March announcement said refunds would be processed automatically upon cancellation. The concept takes that
            at its word for disrupted tickets: the ticket works out the refund state, and one action, Don&apos;t travel,
            cancels and files the right claim together.
          </p>

          <div className="irc-bet">
            <div>
              <p className="irc-mono irc-rust irc-bet__n">3 → 1</p>
              <p className="irc-bet__k">Three decisions become one tap</p>
            </div>
            <ul className="irc-checks">
              <li><Icon name="check" className="irc-rust" />The ticket works out if you qualify</li>
              <li><Icon name="check" className="irc-rust" />One button cancels and claims</li>
              <li><Icon name="check" className="irc-rust" />Reason and passengers filled in</li>
              <li><Icon name="check" className="irc-rust" />Rules and who decides don&apos;t change</li>
            </ul>
            <div className="irc-feel">
              <p className="irc-label">What it should feel like <Src>hypothesis</Src></p>
              <p className="irc-feel__q">
                “Your train is running 3 h 40 m late at New Delhi. Not travelling? Get ₹2,490 back. Claim before it leaves,
                expected 14:20.” One tap on Don&apos;t travel, check the passengers, done.
              </p>
            </div>
          </div>

          <p className="irc-label irc-label--top">End to end: every disrupted PNR lands in exactly one state</p>
          <div className="irc-flowmap">
            <div className="irc-flowmap__in">
              <div className="irc-box"><p className="irc-box__t">PNR and chart state</p><p>PRS and e-ticketing</p></div>
              <div className="irc-box"><p className="irc-box__t">Live delay at the boarding station</p><p>NTES</p></div>
              <div className="irc-box"><p className="irc-box__t">A versioned rules table</p><p>one owner, drives all the copy</p></div>
            </div>
            <div className="irc-box irc-box--dark irc-flowmap__svc">
              <p className="irc-box__t">Rules service</p>
              <p>Works out the state, the amount, the deadline and which clock it runs on</p>
            </div>
            <div className="irc-flowmap__lanes">
              <p className="irc-flowmap__head"><span>State on the ticket</span><span>What the passenger does</span><span>Where it ends</span></p>
              {lanes.map((l) => (
                <div key={l.state[0]} className={`irc-lane irc-lane--${l.tone}`}>
                  <div className="irc-box irc-lane__state"><p className="irc-box__t">{l.state[0]}</p><p>{l.state[1]}</p></div>
                  <div className={`irc-box irc-lane__act${l.tap ? " irc-lane__act--tap" : ""}`}>
                    {l.tap && <span className="irc-lane__tap">1 tap</span>}
                    <p className="irc-box__t">{l.act[0]}</p>{l.act[1] && <p>{l.act[1]}</p>}
                  </div>
                  {l.end[0] ? (
                    <div className={`irc-box irc-lane__end${l.endHyp ? " irc-box--hyp" : ""}`}><p className="irc-box__t">{l.end[0]}</p><p>{l.end[1]}</p></div>
                  ) : <div className="irc-lane__none" aria-hidden="true" />}
                </div>
              ))}
            </div>
          </div>

          <p className="irc-label irc-label--top">How it ships: behind a flag, one zone at a time</p>
          <ol className="irc-phases">
            {phases.map((p) => (
              <li key={p.k} className={p.later ? "is-later" : ""}>
                <span className="irc-phases__dot" aria-hidden="true" />
                <p className="irc-mono irc-phases__k">{p.k}</p>
                <p className="irc-phases__t">{p.t}</p>
                <p className="irc-phases__d">{p.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------------- Decisions ---------------- */}
        <section className="cs-sec" id="s-decisions">
          <p className="cs-eyebrow">Decisions</p>
          <h2 className="cs-h2">Nine decisions, each with a price</h2>
          <p className="cs-lead">
            Each one is a hypothesis until the before and after test. The screen numbers point to the final screens at the
            end of the page.
          </p>

          <ul className="irc-dec">
            {decisions.map((d) => (
              <li key={d.id} className={d.first ? "is-first" : ""}>
                <p className="irc-dec__top">
                  <span className="irc-mono irc-rust">{d.id}</span>
                  {d.first && <span className="irc-dec__first">First release</span>}
                </p>
                <p className="irc-dec__t">{d.t}</p>
                <p className="irc-dec__pm"><span className="irc-mono irc-good" aria-label="gain">+</span>{d.plus}</p>
                <p className="irc-dec__pm"><span className="irc-mono irc-muted" aria-label="cost">−</span>{d.minus}</p>
                <p className="irc-mono irc-dec__s">screens {d.screens}</p>
              </li>
            ))}
          </ul>

          <details className="irc-more">
            <summary>Every decision in full: for the passenger, for IRCTC and the zones, and the cost</summary>
            <div className="cs-tablewrap">
              <table className="irc-table irc-table--dec">
                <thead><tr><th /><th>Decision</th><th>For the passenger</th><th>For IRCTC and the zones</th><th>What it costs</th></tr></thead>
                <tbody>
                  {decisionTable.map(([id, a, b, c, d]) => (
                    <tr key={id}><td className="irc-mono irc-rust">{id}</td><td className="irc-strong">{a}</td><td>{b}</td><td>{c}</td><td>{d}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>

          <div className="irc-two">
            <div>
              <p className="irc-label">Rough priority, RICE <Src>assumption</Src></p>
              <ul className="irc-rice">
                {rice.map((r) => (
                  <li key={r.t} className={r.first ? "is-first" : ""}>
                    <span>{r.t}</span>
                    <span className="irc-rice__track"><span style={{ width: `${(r.v / 6) * 100}%` }} /></span>
                    <span className="irc-mono">{r.v.toFixed(1)}</span>
                  </li>
                ))}
              </ul>
              <p className="irc-small">Rust bars are in the first release. Reach, impact and effort scored 1 to 3, confidence 0.5 to 1 from how strong the evidence is.</p>
            </div>
            <div>
              <p className="irc-label">Not chosen</p>
              <ul className="irc-not">
                {notChosen.map(([t, d, k]) => (
                  <li key={t}><p className="irc-strong">{t}</p><p>{d}</p><span className="irc-mono irc-muted">{k}</span></li>
                ))}
              </ul>
            </div>
          </div>

          <p className="irc-label irc-label--top">Tensions a real team would argue about</p>
          <ul className="irc-tensions">
            {tensions.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        {/* ---------------- Before and after ---------------- */}
        <section className="cs-sec" id="s-before-after">
          <p className="cs-eyebrow">Before and after</p>
          <h2 className="cs-h2">Same train, same rules, less work</h2>
          <p className="cs-lead">
            Rohit and Anjali have a 3A ticket from New Delhi to Lucknow, scheduled at 10:40. At 11:52 the train is running
            3 h 40 m late, expected at 14:20, and they decide not to go. <Src>made-up data</Src>
          </p>

          <div className="irc-ba">
            <figure className="irc-ba__side">
              <figcaption><span className="irc-strong">Today</span><Src>wireframe, not a screenshot</Src></figcaption>
              <div className="irc-wire" aria-label="Wireframe of today's File TDR form">
                <p className="irc-wire__bar">File TDR</p>
                <div className="irc-wire__body">
                  <p className="irc-wire__k">Select reason *</p>
                  <ul className="irc-wire__list">
                    <li>Train late more than three hours and passenger not travelled</li>
                    <li>Train diverted and passenger not travelled</li>
                    <li>Train diverted and not touching boarding station</li>
                    <li>Train diverted and not touching destination</li>
                    <li>Party partially confirmed, all passengers not travelled</li>
                    <li className="irc-wire__more">12 more, including Others</li>
                  </ul>
                  <p className="irc-wire__k">Passengers *</p>
                  <ul className="irc-wire__list irc-wire__list--box">
                    <li>Passenger 1</li>
                    <li>Passenger 2</li>
                  </ul>
                  <p className="irc-wire__btn">Submit</p>
                </div>
              </div>
              <p className="irc-toast"><span className="irc-toast__k">Weeks later</span>TDR status: <span className="irc-mono">EDR REPUDIATE</span></p>
            </figure>

            <div className="irc-ba__mid">
              <div className="cs-tablewrap">
                <table className="irc-table irc-table--ba">
                  <thead><tr><th>The passenger asks</th><th>Today</th><th>With the concept</th></tr></thead>
                  <tbody>
                    {compare.map(([q, a, b]) => (
                      <tr key={q}><td className="irc-strong">{q}</td><td data-k="Today" className={a === "EDR REPUDIATE" ? "irc-mono irc-muted" : "irc-muted"}>{a}</td><td data-k="With the concept">{b}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="irc-tally">
                <span>Decisions the passenger makes</span>
                <span className="irc-stat irc-muted">3</span>
                <Icon name="arrow" className="irc-muted" />
                <span className="irc-stat irc-rust">1</span>
                <span>tap on Don&apos;t travel</span>
              </p>
            </div>

            <figure className="irc-ba__side">
              <figcaption><span className="irc-strong">With Refund Clarity</span><Src>hypothesis</Src></figcaption>
              <div className="cs-shot">
                <img src={`${DIR}/screen-3-01.png`} alt="3.01 · Late ticket, one action" width={780} height={1688} style={{ aspectRatio: "780 / 1688" }} loading="lazy" decoding="async" />
              </div>
              <p className="irc-toast"><span className="irc-toast__k">23 Dec</span><span className="irc-good">Refund approved: ₹2,490.</span> Northern Railway. It reaches your UPI in 3 to 5 working days</p>
            </figure>
          </div>
        </section>

        {/* ---------------- Measuring ---------------- */}
        <section className="cs-sec" id="s-measuring">
          <p className="cs-eyebrow">Measuring it</p>
          <h2 className="cs-h2">Avoided cost and trust. Revenue barely moves</h2>
          <p className="cs-lead">
            IRCTC earns its fee per ticket booked, so clearer refunds won&apos;t add income. They can cut support contacts,
            commission cases and review work, and they will raise payouts to passengers who are owed money.{" "}
            <span className="irc-red">Nothing has been measured yet. No baseline is public.</span>
          </p>

          <div className="irc-measure">
            <div>
              <p className="irc-label">What I&apos;d measure</p>
              <div className="irc-tree">
                <div className="irc-box irc-box--dark irc-tree__root">
                  <p className="irc-box__t">North star: made whole without asking</p>
                  <p>eligible PNRs refunded with 0 contacts ÷ eligible PNRs</p>
                </div>
                <ul className="irc-tree__kids">
                  {metrics.map((m) => (
                    <li key={m.t} className={`irc-box${m.key ? " irc-box--key" : ""}${m.guard ? " irc-box--guard" : ""}`}>
                      <p className="irc-box__t">{m.t}</p><p>{m.d}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <p className="irc-label">One year, illustrative <Src>assumption</Src></p>
              {ranges.map((r) => (
                <div key={r.t} className="irc-range">
                  <p className="irc-range__k">{r.t}</p>
                  <p className={`irc-range__v${r.rust ? " irc-rust" : ""}`}><span className="irc-mono">{r.mid}</span><span className="irc-range__m">middle case</span></p>
                  <span className="irc-range__track"><span className={r.rust ? "is-rust" : ""} style={{ width: `${r.at}%` }} /></span>
                  <p className="irc-range__ends irc-mono"><span>{r.lo}</span><span>{r.hi}</span></p>
                </div>
              ))}
              <p className="irc-aside">Both are small next to IRCTC&apos;s <span className="irc-mono">₹1,393 cr</span> FY26 profit. Only ticket volume is a real figure.</p>
            </div>
          </div>

          <p className="irc-label irc-label--top">Which outcomes it actually touches</p>
          <ul className="irc-touch">
            {touches.map(([t, k, n]) => (
              <li key={t}>
                <span>{t}</span>
                <span className="irc-touch__dots" aria-hidden="true">{[1, 2, 3, 4].map((i) => <i key={i} className={i <= n ? "on" : ""} />)}</span>
                <span className="irc-muted">{k}</span>
              </li>
            ))}
            <li><span>Refunds paid to passengers</span><span className="irc-touch__dots" aria-hidden="true" /><span className="irc-rust">Goes up</span></li>
          </ul>

          <details className="irc-more">
            <summary>The model, line by line. Every input except ticket volume is an assumption</summary>
            <div className="cs-tablewrap">
              <table className="irc-table irc-table--model">
                <thead><tr><th /><th>Cautious</th><th>Middle</th><th>Hopeful</th><th>Basis</th></tr></thead>
                <tbody>
                  {model.map(([k, a, b, c, d]) => (
                    <tr key={k}><td className="irc-strong">{k}</td><td className="irc-mono">{a}</td><td className="irc-mono">{b}</td><td className="irc-mono">{c}</td><td><Src>{d}</Src></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>

          <div className="irc-pitch">
            <p className="irc-serif-note">Pitch it as keeping the March promise, not as a saving</p>
            <ol className="irc-proof">
              {proof.map(([k, d]) => (
                <li key={k}><span className="irc-mono irc-rust">{k}</span><p>{d}</p></li>
              ))}
            </ol>
          </div>
          <p className="irc-small">
            In the test, success means people name the right action, deadline and amount range, with a 1 to 7 confidence
            score. Ship only if avoidable rejections fall and the invalid-claim rate holds.
          </p>
        </section>

        {/* ---------------- Risks ---------------- */}
        <section className="cs-sec" id="s-risks">
          <p className="cs-eyebrow">Risks and next research</p>
          <h2 className="cs-h2">A wrong refund state is worse than none</h2>
          <p className="cs-lead">
            Most of the risk sits in data this design doesn&apos;t control. So the plan starts with checking what the live app
            does today, and runs the computed states in the background before anyone sees them.
          </p>

          <div className="irc-risk">
            <div>
              <p className="irc-label">What could go wrong</p>
              <div className="irc-matrix" role="table" aria-label="Risks by impact and likelihood">
                {matrix.map((row, ri) => (
                  <div key={row.impact} className="irc-matrix__row" role="row">
                    <span className="irc-matrix__y" role="rowheader">{row.impact}</span>
                    {row.cells.map((cell, ci) => (
                      <div key={ci} role="cell" className={`irc-matrix__cell irc-heat-${Math.max(0, ci - ri + 1)}`}>
                        {cell.map(([id, t]) => (
                          <p key={id}><span className="irc-mono irc-rust">{id}</span> {t}</p>
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
                <div className="irc-matrix__x" aria-hidden="true"><span /><span>Low</span><span>Medium</span><span>High</span></div>
              </div>
              <p className="irc-small">Impact up the side, likelihood along the bottom.</p>
            </div>
            <div>
              <p className="irc-label">The three that matter most</p>
              <ul className="irc-top3">
                {topRisks.map(([id, t, d]) => (
                  <li key={id} className="irc-box"><p className="irc-box__t"><span className="irc-mono irc-rust">{id}</span> {t}</p><p>{d}</p></li>
                ))}
              </ul>
            </div>
          </div>

          <p className="irc-label irc-label--top">What it depends on, outside design&apos;s reach</p>
          <ul className="irc-deps">
            {deps.map(([d, o]) => (
              <li key={d}><span>{d}</span><span className="irc-owner">{o}</span></li>
            ))}
          </ul>

          <div className="irc-sink">
            <div className="irc-fail-card">
              <p className="irc-fail-card__t">What would sink it</p>
              <p>The live app already shows eligibility, or CRIS ships automatic delay refunds.</p>
              <Src>neither looks true: IRCTC still asked for a TDR on 5 Nov 2026</Src>
            </div>
            <div>
              <p className="irc-label">Still unanswered</p>
              <ul className="irc-open">
                {unanswered.map((q) => <li key={q}>{q}</li>)}
              </ul>
            </div>
          </div>

          <p className="irc-label irc-label--top">What I&apos;d research next</p>
          <ol className="irc-phases irc-phases--research">
            {research.map(([k, t, d]) => (
              <li key={k}>
                <span className="irc-phases__dot" aria-hidden="true" />
                <p className="irc-mono irc-phases__k">{k}</p>
                <p className="irc-phases__t">{t}</p>
                <p className="irc-phases__d">{d}</p>
              </li>
            ))}
          </ol>

          <details className="irc-more">
            <summary>Knock-on effects to watch</summary>
            <ul className="irc-tensions">
              {knockOn.map((k) => <li key={k}>{k}</li>)}
            </ul>
          </details>
        </section>

        {/* ---------------- Final screens (v3, images as exported) ---------------- */}
        <section className="cs-sec cs-sec--img" id="s-screens">
          <p className="cs-eyebrow">Final screens</p>
          <figure className="cs-wide irc-flow">
            <img
              src={`${DIR}/screen-flow.png`}
              alt="How the screens connect: the main path for a late train, its branches and the other states"
              width={4540}
              height={1800}
              style={{ aspectRatio: "4540 / 1800" }}
              loading="lazy"
              decoding="async"
            />
          </figure>

          {GROUPS.map((g) => (
            <div className="irc-group" key={g.title}>
              <h3 className="cs-h3">{g.title}</h3>
              <div className="irc-screens">
                {g.screens.map((s) => (
                  <figure className="irc-screen" key={s.id}>
                    <div className="cs-shot">
                      <img
                        src={`${DIR}/screen-${s.id}.png`}
                        alt={`${s.id.replace("-", ".")} · ${s.name}`}
                        width={780}
                        height={1688}
                        style={{ aspectRatio: "780 / 1688" }}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <img
                      className="irc-note"
                      src={`${DIR}/note-${s.id}.png`}
                      alt={s.note}
                      width={780}
                      height={NOTE_H[s.id]}
                      style={{ aspectRatio: `780 / ${NOTE_H[s.id]}` }}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </CaseStudyLayout>
  );
}
