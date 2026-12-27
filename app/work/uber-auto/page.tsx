import type { Metadata } from "next";
import { rcTheme } from "@/lib/rcFonts";
import BoardFrame from "@/components/BoardFrame";
import { boardUrl } from "@/lib/boards";
import QuoteStrip from "@/components/QuoteStrip";
import Constraints from "@/components/uber/Constraints";
import CaseStudyLayout, { type Toc } from "@/components/CaseStudyLayout";
import Slide from "@/components/BoardSlide";
import { UBER_SLIDES } from "@/components/uber/slides";

export const metadata: Metadata = {
  title: "Uber Auto — Fare clarity at the curb · Ajay Srivastava",
  description:
    "Independent concept. A clearer fare handoff for Uber Auto in India: one itemized bill on both phones, a reason for every change, and a way out if a rider feels unsafe."
};

// The case study is the artifact "Uber Auto — Fare clarity at the curb": its
// 1920 x 1080 slides (page 1, less the Base and sources slides) and the
// eight-screen flow board (page 2), both
// shown exactly as designed. Only the title block, meta row and contents rail
// are added, so the page reads like the other project pages. Uber Base blue
// leads the rail; the whole page is set in Figtree, as the artifact is.
const ACCENT = "#276EF1";

const TOC: Toc[] = [
  { id: "s-overview", num: "01", label: "Overview" },
  { id: "s-moment", num: "02", label: "The moment" },
  { id: "s-evidence", num: "03", label: "Evidence and limits" },
  { id: "s-before-after", num: "04", label: "Before and after" },
  { id: "s-constraints", num: "05", label: "Constraints" },
  { id: "s-decisions", num: "06", label: "Decisions", star: true },
  { id: "s-screens", num: "07", label: "Final screens", star: true },
  { id: "s-impact", num: "08", label: "Expected impact" }
];

const S = Object.fromEntries(UBER_SLIDES.map((s) => [s.id, s]));

export default function UberAutoPage() {
  return (
    <CaseStudyLayout toc={TOC} accent={ACCENT} className={`${rcTheme} ub-page`}>
      <div className="ub">
        <section className="ub-hero" aria-label="Cover">
          <Slide slide={S.cover} />
        </section>

        <header className="cs-title" id="s-overview">
          <div className="cs-tags">
            <span className="cs-tag">Case Study</span>
            <span className="cs-tag">Independent concept</span>
            <span className="cs-tag">Mobile · Mobility</span>
          </div>
          <h1 className="cs-title__h">Uber Auto: fare clarity at the curb</h1>
          <p className="cs-title__lead">
            A clearer fare handoff for Uber Auto in India. The rider books at one amount, the fare can still move on
            the way, and at drop-off the two phones can show two different totals.
          </p>
          <p className="ub-disclaim">
            Educational concept · not an Uber release. Independent work, not affiliated with or approved by Uber.
            Findings are from desk research.
          </p>
        </header>

        <div className="cs-meta">
          <div className="cs-meta__col"><span className="cs-meta__k">Role</span><span className="cs-meta__v">Product Designer</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Timeline</span><span className="cs-meta__v">Dec 2026</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Team</span><span className="cs-meta__v">Solo</span></div>
          <div className="cs-meta__col"><span className="cs-meta__k">Skills</span><span className="cs-meta__v">Product thinking · Desk research · Service design · UX writing · Decision records</span></div>
        </div>

        <QuoteStrip />

        <section className="cs-sec ub-sec" id="s-moment">
          <p className="cs-eyebrow">The moment</p>
          <Slide slide={S.moment} />
        </section>

        <section className="cs-sec ub-sec" id="s-evidence">
          <p className="cs-eyebrow">Evidence and limits</p>
          <Slide slide={S.evidence} />
        </section>

        <section className="cs-sec ub-sec" id="s-before-after">
          <p className="cs-eyebrow">Before and after</p>
          <Slide slide={S["before-after"]} />
        </section>

        <section className="cs-sec ub-sec" id="s-constraints">
          <p className="cs-eyebrow">Constraints</p>
          <Constraints />
        </section>

        <section className="cs-sec ub-sec" id="s-decisions">
          <p className="cs-eyebrow">Decisions</p>
          <div className="ub-stack">
            <Slide slide={S["decisions-1"]} />
            <Slide slide={S["decisions-2"]} />
          </div>
        </section>

        <section className="cs-sec ub-sec" id="s-screens">
          <p className="cs-eyebrow">Final screens</p>
          <div className="ub-board">
            <BoardFrame src="/case/uber/flow-board.html" title="Uber Auto fare flow, 8 screens" />
          </div>
          <p className="cs-note ub-note">
            Drag or swipe to look around, and tap a screen to go to it. To zoom, pinch, Ctrl + scroll or use the + and − buttons.{" "}
            <a href={boardUrl("/case/uber/flow-board.html")} target="_blank" rel="noopener">Open the board on its own page</a>.
          </p>
        </section>

        <section className="cs-sec ub-sec" id="s-impact">
          <p className="cs-eyebrow">Expected impact and pilot</p>
          <Slide slide={S.impact} />
        </section>

      </div>
    </CaseStudyLayout>
  );
}
