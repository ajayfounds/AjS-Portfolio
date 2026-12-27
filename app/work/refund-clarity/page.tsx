import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Libre_Baskerville, Inter, Red_Hat_Mono, IBM_Plex_Sans } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { rcTheme } from "@/lib/rcFonts";
import QuoteStrip from "@/components/QuoteStrip";
import CaseStudyLayout, { type Toc } from "@/components/CaseStudyLayout";
import ProtoFlow from "@/components/ProtoFlow";
import InViewOnce from "@/components/InViewOnce";

export const metadata: Metadata = {
  title: "Refund Clarity — late-train refunds for IRCTC · Ajay Srivastava",
  description:
    "Independent concept. Cancelled trains got fixed this year, late ones didn't. On a late ticket, cancelling becomes the claim: three decisions become one tap."
};

// Theme: Hallmark "Furrow" colours on a white page. Type follows
// rachelchen.tech/projects/openai: Libre Baskerville heads, a plain grotesk for
// reading (that site uses TWK Lausanne, a paid Weltkern face; Inter stands in
// until a licence is bought), Red Hat Mono figures. "Coral" stationery for the
// slip and the cards keeps Geist Sans, already loaded site-wide.
const fwDisplay = Libre_Baskerville({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-fw-display", display: "swap" });
const fwText = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-fw-text", display: "swap" });
const fwMono = Red_Hat_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-fw-mono", display: "swap" });
// The Today wireframe and the toast are UI mocks: they keep their original face.
const uiSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-rc-ui", display: "swap" });

// Burnt tangerine for the case-study chrome (TOC); inside the page tangerine
// is only ever a fill or an edge, never type.
const ACCENT = "#C2410C";
const DIR = "/case/irctc";

const TOC: Toc[] = [
  { id: "s-problem", num: "01", label: "The problem" },
  { id: "s-evidence", num: "02", label: "What the evidence says" },
  { id: "s-journey", num: "03", label: "Today's refund journey" },
  { id: "s-why", num: "04", label: "Why it happens" },
  { id: "s-concept", num: "05", label: "Core flows", star: true },
  { id: "s-decisions", num: "06", label: "Decisions", star: true },
  { id: "s-before-after", num: "07", label: "Before and after" },
  { id: "s-screens", num: "08", label: "Final screens", star: true },
  { id: "s-measuring", num: "09", label: "Measuring it" },
  { id: "s-risks", num: "10", label: "Risks and next research" }
];

/* ---------- small pieces ---------- */

// a source note, in the boards' mono: "fact, Evidence 4"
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
  { icon: "search", t: "Work out if you qualify", d: "3+ hours late at your own boarding station? The rule is in a PDF, the delay in another app", s: "fact, Evidence 1" },
  { icon: "fork", t: "Pick a button, then a reason", d: "Cancel ticket or File TDR, then 1 of 17 reasons, four of them near-identical", s: "Evidence 1, Evidence 9, guides" },
  { icon: "clock", t: "Watch the right clock", d: "Each reason counts its deadline from something different. Nothing counts down", s: "Evidence 1, Evidence 13" },
  { icon: "code", t: "Decode the answer", d: "“EDR REPUDIATE”, weeks later, with no public glossary", s: "Evidence 7, Evidence 14" }
];

const notes = [
  ["fact", "an official or primary source"],
  ["reported", "one passenger's own account"],
  ["interpretation", "my reading of the evidence"],
  ["assumption", "a number I picked to model with"],
  ["hypothesis", "a design bet that needs a test"]
];

const moments: { d: string; t: string; s: string; src: string; tone: "rule" | "harm" | "fixed" | "now" }[] = [
  { d: "16 Jan", t: "New cancel slabs", s: "2 new train types only", src: "fact, Evidence 3", tone: "rule" },
  { d: "24 Mar", t: "TDR “removed”", s: "refund upon cancellation", src: "fact, Evidence 4", tone: "rule" },
  { d: "Apr to Jul", t: "Rejections go on", s: "EDR REPUDIATE, diverted train", src: "reported", tone: "harm" },
  { d: "12 Aug", t: "Cancelled trains fixed", s: "auto refund for e-tickets", src: "fact, Evidence 17", tone: "fixed" },
  { d: "30 Oct", t: "₹3,100 order", s: "over an unexplained ₹1", src: "fact, Evidence 8", tone: "harm" },
  { d: "5 Nov", t: "IRCTC: file a TDR", s: "before actual departure", src: "fact, X reply", tone: "now" }
];

const answers: { who: string; a: string; tone?: "rust" | "red" }[] = [
  { who: "Railway minister | 24 Mar", a: "No TDR needed" },
  { who: "IRCTC on X | 5 Nov", a: "TDR before departure", tone: "rust" },
  { who: "Rules PDF | Jan file", a: "Old 48, 12, 4 h slabs" },
  { who: "Refund guides | Nov 2026", a: "Cancel? TDR? 72 h?", tone: "red" }
];

const cases: { court?: boolean; t: string; d: string; e: string }[] = [
  { court: true, t: "₹10,000 order", d: "split family, EDR REPUDIATE", e: "Evidence 7" },
  { court: true, t: "₹3,100 order", d: "₹1 short, no reason", e: "Evidence 8" },
  { t: "Wrong reason", d: "diverted vs cut short", e: "Evidence 9" },
  { t: "Can't cancel", d: "after a rejected TDR", e: "Evidence 10" },
  { t: "Bad advice", d: "from customer care", e: "Evidence 11" },
  { t: "Filed too early", d: "2.3 h, under the limit", e: "Evidence 12" },
  { t: "Filed too late", d: "after the train left", e: "Evidence 13" },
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
  { col: 2, top: true, node: { n: "2", t: "Travel or not?", d: "Delay, the 3-hour rule and a moving deadline sit in three places", decision: true }, note: { t: "Can't see the threshold", s: "Evidence 12, Evidence 13" } },
  { col: 3, top: true, node: { n: "3", t: "Cancel, or File TDR?", d: "After the chart, only the TDR pays in full" }, note: { t: "Guides disagree", s: "IRCTC on X, 5 Nov" } },
  { col: 4, top: true, node: { n: "4", t: "Which of 17 reasons?", d: "Nothing pre-selected, nothing ruled out", decision: true }, note: { t: "Wrong reason, rejected", s: "Evidence 9" } },
  { col: 5, top: true, node: { n: "5", t: "Ticks each passenger", d: "By hand. The app could know this" }, note: { t: "Miss one, group fails", s: "rule 3(b)" } },
  { col: 5, top: false, node: { n: "6", t: "Confirms, sees no amount", d: "Gets a PNR, a reference and “TDR Status”" }, note: { t: "No refund amount shown", s: "hypothesis", hyp: true } },
  { col: 4, top: false, node: { n: "7", t: "Waits for the zone", d: "The zone where the train ends decides" }, note: { t: "7 to 45+ days", s: "reported, secondary" } },
  { col: 3, top: false, node: { n: "8", t: "Gets a code", d: "EDR REPUDIATED, or money with no breakdown" }, note: { t: "No reason, no rule", s: "Evidence 7, Evidence 14" } },
  { col: 2, top: false, node: { n: "9", t: "What now?", d: "Nothing on the outcome points to a next step", decision: true }, note: { t: "Wrong advice", s: "Evidence 11" } },
  { col: 1, top: false, node: { n: "", t: "Escalates", d: "e-Query, 14646, Rail Madad 139, X, 1915, a consumer commission", escalate: true }, note: { t: "Cancel blocked, fare lost", s: "Evidence 10" } }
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
  ["Wrong reason picked", "The passenger classifies what the system could classify. Evidence 9, the 17 reasons", "High"],
  ["Late or hopeless filing", "The deadline and threshold are hidden when they decide. Evidence 12, Evidence 13", "High"],
  ["An outcome nobody can read", "An internal code is shown and no reason is passed on. Evidence 7, Evidence 14", "High"],
  ["Bad advice from support", "The rules are too complex for front-line staff too. Evidence 11", "Medium"],
  ["A dead end after rejection", "TDR and cancel states weren't designed together. Evidence 10", "Medium, 1 report"],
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
  { id: "Decision 1", t: "Show the state on the ticket", plus: "No guessing if you qualify", minus: "Needs a rules service", first: true, screens: "3.01, 3.06, 3.10" },
  { id: "Decision 2", t: "One deadline, on the right clock", plus: "Stops late filing", minus: "Delay data can be wrong", first: true, screens: "3.01, 3.09" },
  { id: "Decision 3", t: "Cancelling is the claim", plus: "No Cancel or TDR choice", minus: "The most engineering", first: true, screens: "3.01, 3.02, 3.09" },
  { id: "Decision 4", t: "Outcomes in plain words", plus: "Fewer repeat contacts", minus: "Zones must send a reason", first: true, screens: "3.04, 3.05, 3.12" },
  { id: "Decision 5", t: "Warn, never block", plus: "Edge cases still go through", minus: "Some will still lose", screens: "3.06, 3.07" },
  { id: "Decision 6", t: "No dead ends", plus: "A way back after a rejection", minus: "Two systems in sync", first: true, screens: "3.03, 3.09" },
  { id: "Decision 7", t: "Say when data is missing", plus: "No promises it can't keep", minus: "Back to today's work", screens: "3.01, 3.11" },
  { id: "Decision 8", t: "Alert at 3 hours", plus: "Nobody misses the moment", minus: "Weakest evidence", screens: "3.08" },
  { id: "Decision 9", t: "Dispute “you travelled”", plus: "See the record they used", minus: "Zones share TTE data", screens: "3.13" }
];

const decisionTable = [
  ["Decision 1", "Work out the state and show it on the ticket", "They no longer have to decide whether they qualify. Recognition beats recall", "Fewer claims that can't win and fewer support contacts, using data Railways already has", "Needs a rules service and depends on how good the delay data is"],
  ["Decision 2", "One deadline, on the right clock, with a data time", "Stops late filing. Minutes when under 2 hours, a clock time otherwise, never seconds", "Moves the main metric: rejections that could have been avoided", "Delay data can be wrong, so show the time it was read and honour claims made while eligible"],
  ["Decision 3", "One action: on a late ticket, cancelling is the claim", "No choosing between Cancel ticket and File TDR, and no list of 17 reasons", "Does what the March announcement described, and cuts wrong-path and wrong-reason rejections", "Cancel has to read live delay and chart state across IRCTC and zone systems. The most engineering of the set"],
  ["Decision 4", "Every outcome in plain words: reason, rule, amount, date, next step", "A status you can act on. The code stays, small, as a reference", "Fewer repeat contacts and commission cases like the ₹10,000 and ₹3,100 orders", "Needs a reason field from zones. Until then: a generic “not approved” and an appeal link"],
  ["Decision 5", "Warn about claims that will fail, but never block them", "Prevents errors while keeping real edge cases fileable", "Less review work for zonal refund offices", "Some people will still file a claim that fails"],
  ["Decision 6", "A claim never stops you cancelling", "There's a way back after a rejection. Withdrawing restores Cancel", "Avoids total-loss complaints like Evidence 10", "TDR and cancel states have to be designed together, across two systems"],
  ["Decision 7", "Say so when the data is missing", "Shows the last known time and makes no promise it can't keep", "No promise the zone later breaks. A wrong state is worse than none", "In that moment the passenger is back to today's work"],
  ["Decision 8", "Alert when the delay crosses 3 hours (phase 2, A/B)", "They don't have to catch the moment themselves", "Fewer missed refunds. Valid payouts go up, which is watched and not minimised", "The weakest evidence of the set. One alert per PNR per threshold"],
  ["Decision 9", "Let them dispute a “you travelled” rejection", "They see the record the zone used and can challenge it directly", "Fewer escalations to Rail Madad and consumer commissions", "Zones have to share the chart or TTE record behind each rejection"]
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
  ["Automatic refunds for no-shows", "The right end state, but it needs policy, and TTE records can be disputed (Evidence 7)", "Vision"]
];

const tensions: [string, string, string][] = [
  ["More valid refunds", "cost the zones money", "Present it as following rules that already exist"],
  ["One-tap claims", "make a false “didn't travel” easier", "The chart and TTE check stays after filing"],
  ["Alerts", "can turn into noise", "One per threshold, only for PNRs that haven't boarded"],
  ["Running data", "can be wrong", "Show when it was read, and protect a claim made before it changed"]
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

const touches: [string, string, number][] = [
  ["Support cost: 14646, e-Query, email", "Yes, the main one", 4],
  ["Consumer commission cases like evidence 7 and 8", "Yes", 3],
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
  { impact: "High", cells: [[["Risk 7", "Load at Tatkal hour"]], [["Risk 1", "Delay data wrong"]], [["Risk 2", "No reason from zones"]]] },
  { impact: "Medium", cells: [[["Risk 9", "Accessibility slips"]], [["Risk 4", "More false claims"], ["Risk 5", "Payouts look like overrun"], ["Risk 6", "Copy reads as a promise"]], [["Risk 3", "Rules change again"]]] },
  { impact: "Low", cells: [[], [["Risk 8", "Too many alerts"]], []] }
];

const topRisks = [
  ["Risk 2", "Zones won't send a reason", "Ship a generic “not approved” with an appeal link, then make the reason feed a phase 1 dependency"],
  ["Risk 1", "Delay data is wrong or late", "Show when it was read, run shadow mode first, and honour any claim made while the app said eligible"],
  ["Risk 7", "Extra load at Tatkal hour", "A cached, read-only state. Nothing is worked out on the booking path"]
];

// who has to say yes, grouped by owner
const deps: [string, string[]][] = [
  ["CRIS", ["One versioned rules table that drives app copy, support scripts and the PDF together", "Station-level delay from NTES with known accuracy, and one owner for “actual departure”"]],
  ["Zones, Railway Board", ["A reason field on every rejection, as a fixed list of codes"]],
  ["PRS, e-ticketing", ["Live PNR, chart and linked-PNR state on the ticket screen"]],
  ["Legal", ["A review of the copy so it informs without reading as a guarantee"]]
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

// the case in four numbers, for a ten-second read
const short: { k: string; n: string; d: string }[] = [
  { k: "Problem", n: "8 months", d: "between “TDR removed” and IRCTC asking for one again" },
  { k: "Why", n: "4 bodies", d: "hold one refund, and nobody is measured on the payout" },
  { k: "Concept", n: "3 → 1", d: "decisions become one tap on a late ticket" },
  { k: "Proof", n: "4 weeks", d: "of shadow mode in one zone before anyone sees it" }
];

// the example trip on a 10:00 to 15:00 axis (300 minutes)
const at = (h: number, m: number) => `${(((h - 10) * 60 + m) / 300) * 100}%`;

// middle case of the illustrative model, one step at a time; bar width is log scale
const funnel: { n: string; t: string; rate: string; w: number }[] = [
  { n: "53 crore", t: "online tickets a year", rate: "fact, FY26", w: 100 },
  { n: "26.5 lakh", t: "end in a TDR", rate: "× 0.5%", w: 38 },
  { n: "5.3 lakh", t: "are rejected", rate: "× 20%", w: 19 },
  { n: "2.65 lakh", t: "rejections the design prevents", rate: "× 50%", w: 11 }
];

/* ---------- final screens (v3) ---------- */

type Screen = { id: string; name: string; note: string };
const GROUPS: { title: string; screens: Screen[] }[] = [
  {
    title: "Main path: late train, one action, result",
    screens: [
      { id: "3-01", name: "Late ticket, one action", note: "Decision 1, Decision 2, Decision 3. One button replaces Cancel ticket and File TDR on a late ticket. Today IRCTC still tells people to file a TDR before departure (X, 5 Nov 2026). The rule version sits under the deadline. Maths: 2 × ₹1,245 = ₹2,490, 10:40 + 3 h 40 m = 14:20." },
      { id: "3-02", name: "Don't travel: cancel and claim", note: "Decision 3. Cancelling here is free and files the late-train claim for them, with the reason filled in from the PNR and running status. Nobody chooses between two buttons that look alike but pay differently." },
      { id: "3-03", name: "Cancelled, claim with the zone", note: "Decision 4, Decision 6. Says the ticket is cancelled and the claim is with the zone, roughly how long that takes, and how to withdraw. 7 to 45 days is a secondary figure: swap in zone data." },
      { id: "3-04", name: "Approved", note: "Decision 4. Plain result, itemised. The ₹1 gap case (Kerala commission, 30 Oct 2026) is the reason the breakdown is shown. The original code stays small, for support." },
      { id: "3-05", name: "Not approved, under 3 hours", note: "Decision 4. The cancel-anyway branch: the train left 2 h 50 m late. Reason, rule, the data used and a next step. Needs a reason field from zones (Risk 2)." },
      { id: "3-13", name: "Not approved, records say you travelled", note: "Decision 9. New in v3. A post-reform complaint says a TDR was rejected as 'passenger travelled' when they hadn't boarded. This shows the record used and gives a direct dispute. Needs zones to share the chart or TTE record." }
    ]
  },
  {
    title: "Branch: the delay is still under 3 hours",
    screens: [
      { id: "3-06", name: "Not eligible yet", note: "Decision 5. Live delay against the threshold, 2 h 18 m of 3 h. Tell me is the main action. Cancelling now would cost the normal charge, so the screen says so." },
      { id: "3-07", name: "Cancelling anyway", note: "Decision 5. Cancelling under 3 hours is an ordinary cancellation with an ordinary charge, not a late-train claim. The sheet shows that amount before they commit." },
      { id: "3-08", name: "The 3-hour alert (phase 2)", note: "Decision 8, phase 2, A/B. One alert per PNR per threshold, only before boarding. Weakest evidence of the set. The SMS reaches people without the app." }
    ]
  },
  {
    title: "Other states: family, already automatic, missing data, the list",
    screens: [
      { id: "3-09", name: "Split family booking", note: "Split family. Its own clock: 30 minutes before scheduled departure, which doesn't move with a delay. All four start ticked. ₹60 clerkage per passenger is a placeholder. Claim button not wired." },
      { id: "3-10", name: "Cancelled train, already automatic", note: "Already solved today: cancelled trains are refunded on their own (12 Aug 2026). Kept as a state so people stop filing TDRs they don't need. No longer counted as a pain point." },
      { id: "3-11", name: "Running status unavailable", note: "Decision 7. Last known time, no promise. Filing by hand still works from a short list. The passenger only falls back to today's work when the data is actually missing." },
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
    <CaseStudyLayout toc={TOC} accent={ACCENT} className={rcTheme}>
      <div className={`irc irc--fw ${fwDisplay.variable} ${fwText.variable} ${fwMono.variable} ${GeistMono.variable} ${uiSans.variable}`}>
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
            <span className="cs-tag">Mobile | Rail</span>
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
          <div className="cs-meta__col"><span className="cs-meta__k">Role</span><span className="cs-meta__v">Product Designer, Researcher</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Timeline</span><span className="cs-meta__v">Nov 2026</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Team</span><span className="cs-meta__v">Solo</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Skills</span><span className="cs-meta__v">Research, Service design, UX writing, Concept screens</span></div>
        </div>

        <QuoteStrip />

        <div className="irc-short" aria-label="The case in four numbers">
          {short.map((c) => (
            <div key={c.k} className="irc-short__c">
              <p className="irc-short__k">{c.k}</p>
              <p className="irc-short__n irc-mono">{c.n}</p>
              <p className="irc-short__d">{c.d}</p>
            </div>
          ))}
        </div>

        {/* ---------------- The problem ---------------- */}
        <section className="cs-sec" id="s-problem">
          <p className="cs-eyebrow">The problem</p>
          <h2 className="cs-h2">A late train still means filing a TDR</h2>

          <div className="irc-quotes">
            <figure className="irc-quote">
              <figcaption className="irc-quote__by">24 Mar 2026 | Railway minister</figcaption>
              <blockquote className="irc-quote__q">“TDR filing for e-tickets is removed”</blockquote>
              <Src>fact, Evidence 4</Src>
            </figure>
            <div className="irc-quotes__gap">
              <span className="irc-mono">8 months</span>
              <Icon name="arrow" />
            </div>
            <figure className="irc-quote irc-quote--now">
              <figcaption className="irc-quote__by">5 Nov 2026 | IRCTC on X</figcaption>
              <blockquote className="irc-quote__q">“File the TDR before the train actually leaves”</blockquote>
              <Src>fact, IRCTC reply on X</Src>
            </figure>
          </div>

          <div className="irc-case">
            <figure className="irc-clock">
              <figcaption className="irc-label">Two clocks decide the refund. The app shows neither</figcaption>
              <InViewOnce className="irc-clock__plot">
                <span className="irc-clock__line irc-clock__line--now" style={v({ "--x": at(11, 52) })} />
                <span className="irc-clock__line irc-clock__line--rule" style={v({ "--x": at(13, 40) })} />
                <span className="irc-clock__line irc-clock__line--due" style={v({ "--x": at(14, 20) })} />
                <p className="irc-clock__lab" style={v({ "--x": at(11, 52) })}><span className="irc-clock__txt"><span className="irc-mono">11:52</span> they check the app</span></p>
                <p className="irc-clock__lab irc-clock__lab--end" style={v({ "--x": at(13, 40) })}><span className="irc-clock__txt"><span className="irc-mono">13:40</span> 3 hours late: full refund from here</span></p>
                <p className="irc-clock__lab irc-clock__lab--end irc-rust" style={v({ "--x": at(14, 20) })}><span className="irc-clock__txt"><span className="irc-mono">14:20</span> claim before it actually leaves</span></p>
                <div className="irc-clock__track">
                  <span className="irc-clock__late" style={{ left: at(10, 40), width: `calc(${at(14, 20)} - ${at(10, 40)})` }}>
                    <span>3 h 40 m late</span>
                  </span>
                  <span className="irc-clock__dot" style={{ left: at(10, 40) }} title="Scheduled 10:40" />
                  <span className="irc-clock__dot irc-clock__dot--due" style={{ left: at(14, 20) }} title="Expected 14:20" />
                </div>
                <div className="irc-clock__axis irc-mono" aria-hidden="true">
                  {["10:00", "11:00", "12:00", "13:00", "14:00", "15:00"].map((t, i) => <span key={t} style={{ left: `${i * 20}%` }}>{t}</span>)}
                </div>
              </InViewOnce>
              <p className="irc-small">
                Scheduled 10:40 from New Delhi, now expected 14:20. If neither of them travels they&apos;re owed the full{" "}
                <span className="irc-mono">₹2,490</span>, and if the delay changes, the deadline moves with it.
              </p>
            </figure>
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

          <div className="irc-reasons">
            <p className="irc-label">Inside File TDR: 17 reasons, nothing pre-selected</p>
            <ol className="irc-reasons__grid" aria-label="17 reasons, four of them near-identical">
              {Array.from({ length: 17 }, (_, i) => (
                <li key={i} className={i < 4 ? "is-near" : ""}><i /><i /></li>
              ))}
            </ol>
            <p className="irc-legend">
              <span><i className="irc-sw irc-sw--fail" /> Four of them near-identical</span>
              <span><i className="irc-sw irc-sw--plain" /> Thirteen others</span>
              <span className="irc-src">a wrong pick fails (fact, Evidence 1; reported, Evidence 9)</span>
            </p>
          </div>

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
            The March announcement covered a passenger who cancels. A train that turns late after the chart still runs on
            a TDR, filed before it actually leaves.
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
              <span><i className="irc-pin irc-pin--court" aria-hidden="true" /> Court order</span>
              <span><i className="irc-pin irc-pin--account" aria-hidden="true" /> One person&apos;s account</span>
            </span>
          </div>
          <ul className="irc-cases">
            {cases.map((c) => (
              <li key={c.e}>
                <i className={`irc-pin irc-pin--${c.court ? "court" : "account"}`} aria-hidden="true" />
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
                None of the 120 recent Play Store reviews in the sample mention TDR <Src>Evidence 16</Src>. The problem shows up in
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
                  style={v({ "--c": j.col, "--r": j.top ? 1 : 4, "--o": i * 2 + (j.top ? 0 : 1) , "--i": i + 1 })}
                >
                  <p>{j.note.t}</p>
                  <Src>{j.note.s}</Src>
                </div>,
                <div
                  key={`node-${i}`}
                  className={`irc-j${cls} ${j.top ? "irc-j--top" : "irc-j--bottom"}${j.col === 5 && j.top ? " irc-j--turn" : ""}`}
                  style={v({ "--c": j.col, "--r": j.top ? 2 : 3, "--o": i * 2 + (j.top ? 1 : 0) , "--i": i + 1 })}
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
            <Src>fact: roles | interpretation: the rest</Src>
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

          <p className="irc-label irc-label--top">Asking why, for a rejected late-train claim <Src>Evidence 12, Evidence 13</Src></p>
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
                    <tr key={a}><td className="irc-strong">{a}</td><td data-k="Probable cause">{b}</td><td data-k="Confidence" className="irc-muted">{c}</td></tr>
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
          <p className="cs-eyebrow">Core flows</p>
          <h2 className="cs-h2">On a late ticket, cancelling becomes the claim</h2>
          <p className="cs-lead">
            The March announcement promised refunds “upon cancellation”. The concept takes it at its word: the ticket works
            out the refund, and one action cancels and files the right claim together.
          </p>

          {/* the solution, moving: the final screens wired together and recorded */}
          <ProtoFlow
            base="irctc" tone="rail" id="late-train"
            title="A late train: one tap cancels and claims"
            lead="The main path, from the ticket to the money."
            label="Walkthrough of the Refund Clarity screens: a late ticket offering ₹2,490 back, the cancel and claim sheet, the claim with Northern Railway, the refunds list, then the approved refund"
            notes={[
              { t: "The ticket works it out", d: "The amount, the reason and the deadline are already there: ₹2,490, claim before 14:20." },
              { t: "One tap cancels and claims", d: "The reason comes from the PNR and the running status. There is no separate TDR to file." },
              { t: "It says who has the claim", d: "Northern Railway decides, usually in 7 to 45 days." },
              { t: "Days later, a plain result", d: "Approved, itemised, and with the date the money arrives." }
            ]}
          />
          <ProtoFlow
            base="irctc" tone="rail" id="under-three-hours"
            title="Still under three hours: waiting costs nothing"
            lead="What happens when the train is late, but not late enough yet."
            label="Walkthrough of the Refund Clarity screens: a ticket 2 h 18 m late, the warning that cancelling now may refund nothing, the lock screen alert when the delay passes three hours, then the ticket with the refund available"
            notes={[
              { t: "Not yet, and by how much", d: "The delay is shown against the threshold: 2 h 18 m of 3 h." },
              { t: "A warning before, not after", d: "Cancelling now likely refunds ₹0, and the sheet says so before anyone commits." },
              { t: "The app does the waiting", d: "A push and an SMS go out when the delay passes three hours." },
              { t: "Back to one tap", d: "The alert opens the ticket with the refund ready to claim." }
            ]}
          />
          <ProtoFlow
            base="irctc" tone="rail" id="claim-by-hand"
            title="No running status: claiming still works"
            lead="The fallback when the data is missing, and the list that holds every refund."
            label="Walkthrough of the Refund Clarity screens: running status unavailable, picking a reason by hand, the claim with Northern Railway, the refunds list, then a cancelled train that refunds on its own"
            notes={[
              { t: "No data, no guess", d: "The last update is 54 minutes old, so the app says that and makes no promise." },
              { t: "A short list, not seventeen reasons", d: "Only the likely ones for this ticket." },
              { t: "Every refund in one list", d: "Each one carries a sentence on where it stands." },
              { t: "Cancelled trains refund themselves", d: "The screen says there is nothing to do, so nobody files a TDR they don’t need." }
            ]}
          />

          <div className="irc-collapse">
            <div className="irc-collapse__row">
              <p className="irc-collapse__k">Today</p>
              <ol className="irc-collapse__flow">
                <li className="irc-cf">Hears it&apos;s late</li>
                <li className="irc-cf irc-cf--dec">Do I qualify?</li>
                <li className="irc-cf irc-cf--dec">Cancel, or File TDR?</li>
                <li className="irc-cf irc-cf--dec">Which of 17 reasons?</li>
                <li className="irc-cf irc-cf--dim">Waits for a code</li>
              </ol>
              <p className="irc-collapse__n"><span className="irc-mono irc-rust">3</span> decisions</p>
            </div>
            <div className="irc-collapse__row irc-collapse__row--new">
              <p className="irc-collapse__k">Refund Clarity</p>
              <ol className="irc-collapse__flow">
                <li className="irc-cf">Ticket shows <span className="irc-mono">₹2,490</span> and <span className="irc-mono">14:20</span></li>
                <li className="irc-cf irc-cf--tap">Don&apos;t travel, get ₹2,490 back</li>
                <li className="irc-cf">Outcome in plain words</li>
              </ol>
              <p className="irc-collapse__n"><span className="irc-mono irc-rust">1</span> tap</p>
            </div>
            <p className="irc-small">The rules, and who decides, stay exactly as they are.</p>
          </div>

          <div className="irc-feel irc-feel--wide">
            <p className="irc-label">What it should feel like <Src>hypothesis</Src></p>
            <p className="irc-feel__q">
              “Your train is running 3 h 40 m late at New Delhi. Not travelling? Get ₹2,490 back. Claim before it leaves,
              expected 14:20.” One tap on Don&apos;t travel, check the passengers, done.
            </p>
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
                    <tr key={id}><td className="irc-mono irc-rust">{id}</td><td className="irc-strong">{a}</td><td data-k="For the passenger">{b}</td><td data-k="For IRCTC and the zones">{c}</td><td data-k="What it costs">{d}</td></tr>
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
              <p className="irc-small">Orange bars are in the first release. Reach, impact and effort scored 1 to 3, confidence 0.5 to 1 from how strong the evidence is.</p>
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
          <ul className="irc-tens">
            {tensions.map(([g, t, a]) => (
              <li key={g}>
                <p className="irc-tens__pull"><span className="irc-strong">{g}</span> <span className="irc-red">{t}</span></p>
                <p className="irc-tens__ans"><Src>my answer</Src> {a}</p>
              </li>
            ))}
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
                <img src={`${DIR}/screen-3-01.png`} alt="3.01: Late ticket, one action" width={780} height={1688} style={{ aspectRatio: "780 / 1688" }} loading="lazy" decoding="async" />
              </div>
              <p className="irc-toast"><span className="irc-toast__k">23 Dec</span><span className="irc-good">Refund approved: ₹2,490.</span> Northern Railway. It reaches your UPI in 3 to 5 working days</p>
            </figure>
          </div>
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
                        alt={`${s.id.replace("-", ".")}: ${s.name}`}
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

        {/* ---------------- Measuring ---------------- */}
        <section className="cs-sec" id="s-measuring">
          <p className="cs-eyebrow">Measuring it</p>
          <h2 className="cs-h2">Avoided cost and trust. Revenue barely moves</h2>
          <p className="cs-lead">
            IRCTC earns per ticket booked, so this isn&apos;t a revenue play. It cuts support load and pays people what
            they&apos;re owed. <span className="irc-red">Nothing has been measured yet. No baseline is public.</span>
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
              <p className="irc-label">Which outcomes it actually touches</p>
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
            </div>
          </div>

          <div className="irc-label irc-label--top irc-label--split">
            <span>How the middle case adds up, one year</span>
            <Src>assumption: only ticket volume is a real figure</Src>
          </div>
          <InViewOnce className="irc-funnel">
            <ol className="irc-funnel__steps">
              {funnel.map((f, i) => (
                <li key={f.n} style={v({ "--i": i })}>
                  <span className="irc-mono irc-funnel__n">{f.n}</span>
                  <span className="irc-funnel__t">{f.t}</span>
                  <span className="irc-funnel__track"><span style={{ width: `${f.w}%` }} /></span>
                  <span className="irc-mono irc-funnel__r">{f.rate}</span>
                </li>
              ))}
            </ol>
            <div className="irc-funnel__out">
              <div className="irc-funnel__res">
                <p className="irc-mono irc-funnel__big">₹2.39 cr</p>
                <p>support cost avoided <Src>1.5 contacts × ₹60 each</Src></p>
                <span className="irc-range__track"><span style={{ width: "16%" }} /></span>
                <p className="irc-range__ends irc-mono"><span>₹0.19 cr cautious</span><span>₹14.85 cr hopeful</span></p>
              </div>
              <div className="irc-funnel__res irc-funnel__res--rust">
                <p className="irc-mono irc-funnel__big">₹21.2 cr</p>
                <p>more to passengers, at most <Src>× ₹800 average refund</Src></p>
                <span className="irc-range__track"><span className="is-rust" style={{ width: "23%" }} /></span>
                <p className="irc-range__ends irc-mono"><span>₹2.9 cr cautious</span><span>₹92.8 cr hopeful</span></p>
              </div>
            </div>
          </InViewOnce>
          <p className="irc-small">Funnel bars are on a log scale. Range bars run from the cautious case to the hopeful one.</p>

          <div className="irc-scale" aria-label="Both figures next to IRCTC's FY26 profit">
            <p className="irc-label">Next to IRCTC&apos;s FY26 profit, both are small</p>
            <ul>
              <li><span>Profit, FY26</span><span className="irc-scale__track"><span style={{ width: "100%" }} /></span><span className="irc-mono">₹1,393 cr</span></li>
              <li className="is-rust"><span>More to passengers</span><span className="irc-scale__track"><span style={{ width: "1.52%" }} /></span><span className="irc-mono">₹21.2 cr</span></li>
              <li className="is-rust"><span>Support cost avoided</span><span className="irc-scale__track"><span style={{ width: "0.17%" }} /></span><span className="irc-mono">₹2.39 cr</span></li>
            </ul>
            <p className="irc-serif-note irc-scale__note">So it isn&apos;t pitched as a saving. It&apos;s pitched as keeping the March promise</p>
          </div>

          <details className="irc-more">
            <summary>The model, line by line. Every input except ticket volume is an assumption</summary>
            <div className="cs-tablewrap">
              <table className="irc-table irc-table--model">
                <thead><tr><th /><th>Cautious</th><th>Middle</th><th>Hopeful</th><th>Basis</th></tr></thead>
                <tbody>
                  {model.map(([k, a, b, c, d]) => (
                    <tr key={k}><td className="irc-strong">{k}</td><td data-k="Cautious" className="irc-mono">{a}</td><td data-k="Middle" className="irc-mono">{b}</td><td data-k="Hopeful" className="irc-mono">{c}</td><td data-k="Basis"><Src>{d}</Src></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>

          <p className="irc-label irc-label--top">How it would be proven</p>
          <ol className="irc-phases irc-phases--research">
            {proof.map(([k, d]) => (
              <li key={k}>
                <span className="irc-phases__dot" aria-hidden="true" />
                <p className="irc-mono irc-phases__k">{k}</p>
                <p className="irc-phases__t">{d}</p>
              </li>
            ))}
          </ol>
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
            Most of the risk sits in data this design doesn&apos;t control, so the states run in the background before anyone
            sees them.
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
          <ul className="irc-owners">
            {deps.map(([o, items]) => (
              <li key={o}>
                <p className="irc-owners__o irc-mono">{o}</p>
                <ul>{items.map((d) => <li key={d}>{d}</li>)}</ul>
              </li>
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

      </div>
    </CaseStudyLayout>
  );
}
