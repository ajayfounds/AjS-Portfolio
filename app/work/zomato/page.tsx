import type { Metadata } from "next";
import { rcTheme } from "@/lib/rcFonts";
import BoardFrame from "@/components/BoardFrame";
import { boardUrl } from "@/lib/boards";
import QuoteStrip from "@/components/QuoteStrip";
import Constraints from "@/components/zomato/Constraints";
import CaseStudyLayout, { type Toc } from "@/components/CaseStudyLayout";
import Slide from "@/components/BoardSlide";
import { ZOMATO_BOARDS } from "@/components/zomato/boards";

export const metadata: Metadata = {
  title: "Zomato — Maybes · Ajay Srivastava",
  description:
    "Independent concept. Maybes is a small, availability-checked nudge back to dishes someone nearly ordered on Zomato."
};

// The case study is the artifact "Maybes — Zomato Z3 deep dive": its case study
// boards (page 1) and its screens and handoff board (page 2), shown exactly as
// designed. The title block, meta row, eyebrows and contents rail are added, and
// the sections run in the order the Uber and MakeMyTrip pages use. The page is
// set in Okra, as the artifact is, and its red leads the rail.
const ACCENT = "#CB202D";

const TOC: Toc[] = [
  { id: "s-overview", num: "01", label: "Overview" },
  { id: "s-problem", num: "02", label: "Problem statement" },
  { id: "s-evidence", num: "03", label: "Evidence and open checks" },
  { id: "s-how", num: "04", label: "How it works" },
  { id: "s-constraints", num: "05", label: "Constraints" },
  { id: "s-decisions", num: "06", label: "Decisions", star: true },
  { id: "s-screens", num: "07", label: "Final screens", star: true },
  { id: "s-experiment", num: "08", label: "Experiment" }
];

const B = Object.fromEntries(ZOMATO_BOARDS.map((b) => [b.id, b]));

export default function ZomatoPage() {
  return (
    <CaseStudyLayout toc={TOC} accent={ACCENT} className={`${rcTheme} ub-page zo-page`}>
      <div className="ub">
        <section className="ub-hero" aria-label="Cover">
          <Slide slide={B.cover} />
        </section>

        <header className="cs-title" id="s-overview">
          <div className="cs-tags">
            <span className="cs-tag">Case Study</span>
            <span className="cs-tag">Independent concept</span>
            <span className="cs-tag">Mobile · Food delivery</span>
          </div>
          <h1 className="cs-title__h">Zomato: Maybes</h1>
          <p className="cs-title__lead">
            Someone opens a dish twice, adds it, takes it out and closes the app. The next evening they search from
            scratch. Maybes brings back up to three dishes someone nearly ordered, if they can be ordered right now.
          </p>
          <p className="ub-disclaim">
            Independent concept, not a Zomato release. Restaurants, prices, stock and delivery times are
            illustrative.
          </p>
        </header>

        <div className="cs-meta">
          <div className="cs-meta__col"><span className="cs-meta__k">Role</span><span className="cs-meta__v">Product Designer</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Timeline</span><span className="cs-meta__v">Dec 2026</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Team</span><span className="cs-meta__v">Solo</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Skills</span><span className="cs-meta__v">Product thinking · Desk research · Interaction design · Experiment design · Design handoff</span></div>
        </div>

        <QuoteStrip />

        <section className="cs-sec ub-sec" id="s-problem">
          <p className="cs-eyebrow">Problem statement</p>
          <Slide slide={B.journey} />
        </section>

        <section className="cs-sec ub-sec" id="s-evidence">
          <p className="cs-eyebrow">Evidence and open checks</p>
          <Slide slide={B.evidence} />
        </section>

        <section className="cs-sec ub-sec" id="s-how">
          <p className="cs-eyebrow">How it works</p>
          <Slide slide={B.logic} />
        </section>

        <section className="cs-sec ub-sec" id="s-constraints">
          <p className="cs-eyebrow">Constraints</p>
          <Constraints />
        </section>

        <section className="cs-sec ub-sec" id="s-decisions">
          <p className="cs-eyebrow">Decisions</p>
          <Slide slide={B.decisions} />
        </section>

        <section className="cs-sec ub-sec" id="s-screens">
          <p className="cs-eyebrow">Final screens</p>
          <div className="ub-board">
            <BoardFrame src="/case/zomato/screens-board.html" title="Maybe for tonight?, seven screens and the handoff notes" />
          </div>
          <p className="cs-note ub-note">
            Drag or swipe to look around, and tap a screen to go to it. To zoom, pinch, Ctrl + scroll or use the + and − buttons.{" "}
            <a href={boardUrl("/case/zomato/screens-board.html")} target="_blank" rel="noopener">Open the board on its own page</a>.
          </p>
        </section>

        <section className="cs-sec ub-sec" id="s-experiment">
          <p className="cs-eyebrow">Experiment</p>
          <Slide slide={B.experiment} />
        </section>

      </div>
    </CaseStudyLayout>
  );
}
