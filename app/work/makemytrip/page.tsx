import type { Metadata } from "next";
import { rcTheme } from "@/lib/rcFonts";
import BoardFrame from "@/components/BoardFrame";
import { boardUrl } from "@/lib/boards";
import QuoteStrip from "@/components/QuoteStrip";
import Constraints from "@/components/mmt/Constraints";
import CaseStudyLayout, { type Toc } from "@/components/CaseStudyLayout";
import Slide from "@/components/BoardSlide";
import { MMT_BOARDS } from "@/components/mmt/boards";
import Problem from "@/components/mmt/Problem";

export const metadata: Metadata = {
  title: "MakeMyTrip — Arrival assurance · Ajay Srivastava",
  description:
    "Independent concept. Arrival assurance for prepaid hotel bookings: what's known about the room, who said it and when, and a named person to help when the room is gone."
};

// The case study is the artifact "MakeMyTrip arrival assurance": its
// case study v2 boards (page 1, less What's left to do) and the two screen
// boards (page 2), all shown exactly as designed. Only the title block, meta
// row, problem statement and contents rail are added, so the page reads like
// the other project pages. The page is set in Lato, as the artifact is, and its
// link blue leads the rail.
const ACCENT = "#0868C5";

const TOC: Toc[] = [
  { id: "s-overview", num: "01", label: "Overview" },
  { id: "s-problem", num: "02", label: "Problem statement" },
  { id: "s-evidence", num: "03", label: "What the evidence says" },
  { id: "s-tokyo", num: "04", label: "One night in Tokyo" },
  { id: "s-three-facts", num: "05", label: "Three facts, one word" },
  { id: "s-concept", num: "06", label: "The concept" },
  { id: "s-constraints", num: "07", label: "Constraints" },
  { id: "s-decisions", num: "08", label: "Decisions", star: true },
  { id: "s-screens", num: "09", label: "Final screens", star: true },
  { id: "s-before-after", num: "10", label: "Before and after" },
  { id: "s-measuring", num: "11", label: "Measuring it" }
];

const B = Object.fromEntries(MMT_BOARDS.map((b) => [b.id, b]));

export default function MakeMyTripPage() {
  return (
    <CaseStudyLayout toc={TOC} accent={ACCENT} className={`${rcTheme} ub-page mt-page`}>
      <div className="ub">
        <section className="ub-hero" aria-label="The problem">
          <Slide slide={B.problem} />
        </section>

        <header className="cs-title" id="s-overview">
          <div className="cs-tags">
            <span className="cs-tag">Case Study</span>
            <span className="cs-tag">Independent concept</span>
            <span className="cs-tag">Mobile and desktop · Travel</span>
          </div>
          <h1 className="cs-title__h">MakeMyTrip: arrival assurance</h1>
          <p className="cs-title__lead">
            A prepaid hotel booking can still say Confirmed after the hotel has let the room go, and the guest finds
            out at the front desk. Arrival assurance shows what’s known about the room, who said it and when. If the
            room is gone, one named person looks for another, and the guest can take it or a full refund.
          </p>
          <p className="ub-disclaim">
            Independent educational concept. MakeMyTrip didn’t build, test or launch it. Findings come from public
            desk research.
          </p>
        </header>

        <div className="cs-meta">
          <div className="cs-meta__col"><span className="cs-meta__k">Role</span><span className="cs-meta__v">Product Designer</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Timeline</span><span className="cs-meta__v">Dec 2026</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Team</span><span className="cs-meta__v">Solo</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Skills</span><span className="cs-meta__v">Product thinking · Desk research · Service design · UX writing</span></div>
        </div>

        <QuoteStrip />

        <section className="cs-sec ub-sec" id="s-problem">
          <p className="cs-eyebrow">Problem statement</p>
          <Problem />
        </section>

        <section className="cs-sec ub-sec" id="s-evidence">
          <p className="cs-eyebrow">What the evidence says</p>
          <Slide slide={B.evidence} />
        </section>

        <section className="cs-sec ub-sec" id="s-tokyo">
          <p className="cs-eyebrow">One night in Tokyo</p>
          <Slide slide={B.tokyo} />
        </section>

        <section className="cs-sec ub-sec" id="s-three-facts">
          <p className="cs-eyebrow">Three facts, one word</p>
          <Slide slide={B["three-facts"]} />
        </section>

        <section className="cs-sec ub-sec" id="s-concept">
          <p className="cs-eyebrow">The concept</p>
          <Slide slide={B["five-states"]} />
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
          <div className="mt-boards">
            <div>
              <div className="ub-board">
                <BoardFrame src="/case/mmt/screens-board.html" title="Arrival assurance, six guest screens and the flow" />
              </div>
              <p className="cs-note ub-note">
                What the guest sees. Drag or swipe to look around, and tap a screen to go to it. To zoom, pinch, Ctrl + scroll or use the + and − buttons.{" "}
                <a href={boardUrl("/case/mmt/screens-board.html")} target="_blank" rel="noopener">Open the board on its own page</a>.
              </p>
            </div>
            <div>
              <div className="ub-board">
                <BoardFrame src="/case/mmt/desk-board.html" title="Arrival assurance, the support desk" />
              </div>
              <p className="cs-note ub-note">
                What Riya, the support agent, sees. The six notes open one at a time.{" "}
                <a href={boardUrl("/case/mmt/desk-board.html")} target="_blank" rel="noopener">Open the desk on its own page</a>.
              </p>
            </div>
          </div>
        </section>

        <section className="cs-sec ub-sec" id="s-before-after">
          <p className="cs-eyebrow">Before and after</p>
          <Slide slide={B["before-after"]} />
        </section>

        <section className="cs-sec ub-sec" id="s-measuring">
          <p className="cs-eyebrow">Measuring it</p>
          <Slide slide={B.measuring} />
        </section>

      </div>
    </CaseStudyLayout>
  );
}
