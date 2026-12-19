import type { Metadata } from "next";
import CaseStudyLayout, { type Toc } from "@/components/CaseStudyLayout";
import { rcTheme } from "@/lib/rcFonts";

export const metadata: Metadata = {
  title: "The Cartographer — a 3D browser game built with Claude · Ajay Srivastava",
  description:
    "A third-person exploration puzzle game that runs in the browser on laptops and phones. I directed it and set the look; Claude wrote it in Three.js. Five zones, five puzzles, a hand-drawn map that fills in as you explore."
};

// The game's own antique gold, deepened so it reads on the light page.
const ACCENT = "#8A5A1C";
const PLAY = "https://theoldtales.vercel.app";

const TOC: Toc[] = [
  { id: "s-overview", num: "01", label: "Overview" },
  { id: "s-build", num: "02", label: "How I built it" },
  { id: "s-game", num: "03", label: "The game" },
  { id: "s-play", num: "04", label: "Play it" }
];

const mine = [
  "Wrote the brief: a short third-person exploration game where the map starts blank and fills in as you explore, five zones, five puzzles, and a story to carry it (the last cartographer of his order is too ill to walk, so you chart the blank region for him)",
  "Split the build into three passes so each had one job: every zone playable on placeholder art first, then the map, journal, achievements, settings and saves, then the look",
  "Drew the look myself: concept and key-art sheets for the palette, the character and the UI. They were 2D, so instead of importing them I had Claude restyle the generated world to match, and my key art became the title screen",
  "Planned for my own character model from day one: the first pass left a slot for a Blender character to drop in later",
  "Played every build start to finish and turned what felt off into the brief for the next pass",
  "Owned the repo and the deploy: GitHub for the code, Vercel for the live link"
];

const claudes = [
  "Wrote the game into my repo: world, character, camera, controls, puzzles and the map",
  "Generated all the scenery in code",
  "Restyled the world, character and UI to match my sheets, and put my key art on the title screen",
  "Added unit tests for the puzzle rules, achievements and saves, plus a script that plays all five zones headlessly"
];

const steps = [
  { k: "Brief", v: "I gave Claude the repo and the game I wanted. It built all five zones playable start to finish with placeholder art, with a slot for a Blender character later." },
  { k: "Build", v: "The rest around the zones: the map, journal, achievements, settings and versioned saves." },
  { k: "Restyle", v: "I attached my concept-art sheets. They were 2D, so they couldn't be dropped in as models; instead the generated world, character and UI were restyled to match them." }
];

const zones = [
  { n: "The Trailhead", p: "Right the three survey stakes and turn each vane to sight on the cairn." },
  { n: "The Flooded Terraces", p: "Three sluice wheels each send the water one of two ways; get it to the outfall." },
  { n: "The Whisper Pines", p: "Follow the one chime that is ringing, by sound, rings of light and an on-screen arrow." },
  { n: "The Shattered Overlook", p: "The route slab lists the mark to trust on each tier." },
  { n: "The Vault", p: "Opens once the first four are mapped; set the two dials to the marks from the terrace and the grave." }
];

export default function CartographerCaseStudy() {
  return (
    <CaseStudyLayout toc={TOC} accent={ACCENT} className={rcTheme}>
      <section className="cs-hero cs-hero--video">
        <img
          className="cs-hero__video"
          src="/me/thumbnail_cartographer.webp"
          alt="The Cartographer title screen: a young cartographer looks out over the ruined Hollow Reach"
          loading="eager"
          fetchPriority="high"
          width={2880}
          height={1800}
          decoding="async"
        />
      </section>

      <header className="cs-title">
        <div className="cs-tags">
          <span className="cs-tag">AI build</span>
          <span className="cs-tag">Browser game</span>
          <span className="cs-tag">Three.js · Live</span>
        </div>
        <h1 className="cs-title__h">The Cartographer: a 3D game I directed and built with Claude</h1>
        <p className="cs-title__lead">
          Idris Varrow is the last cartographer of his order, and too ill to walk. One region is still
          blank on its charts. You go in his place. A short third-person exploration game that runs in
          the browser on laptops and phones: five zones, five puzzles, and a hand-drawn map that fills
          in as you explore.
        </p>
        <a className="cs-cta" href={PLAY} target="_blank" rel="noopener noreferrer">
          Play the game <span aria-hidden>↗</span>
        </a>
      </header>

      <div className="cs-meta">
        <div className="cs-meta__col"><span className="cs-meta__k">Role</span><span className="cs-meta__v">Director, AI builder</span></div>
        <div className="cs-meta__col"><span className="cs-meta__k">Timeline</span><span className="cs-meta__v">Nov 2026</span></div>
        <div className="cs-meta__col"><span className="cs-meta__k">Built with</span><span className="cs-meta__v">Claude</span></div>
        <div className="cs-meta__col"><span className="cs-meta__k">Stack</span><span className="cs-meta__v">Three.js · Vite · TypeScript · Vercel</span></div>
      </div>

      <section className="cs-sec" id="s-overview">
        <p className="cs-eyebrow">Overview</p>
        <h2 className="cs-h2">A designer shipping a playable game, not a mockup of one</h2>
        <p className="cs-lead">
          The engineering is Claude&apos;s; the direction, the look and the calls are mine. The result is
          a game anyone can open in a browser tab and finish. No backend: progress saves on your device.
        </p>
        <figure className="cs-wide">
          <img
            src="/case/cartographer/trailhead.webp"
            alt="In game at the Trailhead: the cartographer stands on a forest path below a stone arch, with the zone's task at the top left"
            width={2880}
            height={1800}
            style={{ aspectRatio: "2880 / 1800" }}
            loading="lazy"
            decoding="async"
          />
        </figure>
      </section>

      <section className="cs-sec" id="s-build">
        <p className="cs-eyebrow">How I built it</p>
        <h2 className="cs-h2">I set the direction, Claude wrote the game</h2>

        {/* stacked, one role per row: what I did first, then what Claude did */}
        <div className="ct-who">
          <div className="ct-who__row ct-who__row--me">
            <p className="ct-who__k">What I did</p>
            <ul className="ct-who__list">{mine.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="ct-who__row">
            <p className="ct-who__k">What Claude did</p>
            <ul className="ct-who__list">{claudes.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>

        <h3 className="cs-h3">Three passes</h3>
        <dl className="ct-steps">
          {steps.map((s) => (
            <div key={s.k} className="ct-steps__row">
              <dt>{s.k}</dt>
              <dd>{s.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cs-sec" id="s-game">
        <p className="cs-eyebrow">The game</p>
        <h2 className="cs-h2">Five zones, five puzzles, one map that fills in</h2>
        <p className="cs-lead cs-lead--sm">
          The map starts blank. 100% explored means all 19 landmarks charted and all five zones complete.
        </p>
        <figure className="cs-wide">
          <img
            src="/case/cartographer/map.webp"
            alt="The map of the Hollow Reach at the start: a blank parchment chart and a list of 19 uncharted landmarks"
            width={2880}
            height={1800}
            style={{ aspectRatio: "2880 / 1800" }}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <dl className="ct-steps">
          {zones.map((z) => (
            <div key={z.n} className="ct-steps__row">
              <dt>{z.n}</dt>
              <dd>{z.p}</dd>
            </div>
          ))}
        </dl>
        <p className="cs-note">
          Keyboard and mouse, or touch on a phone. Keys are remappable.
        </p>
      </section>

      <section className="cs-sec" id="s-play">
        <p className="cs-eyebrow">Play it</p>
        <h2 className="cs-h2">Open it in a tab and go map the Hollow Reach</h2>
        <a className="cs-cta" href={PLAY} target="_blank" rel="noopener noreferrer">
          Play The Cartographer <span aria-hidden>↗</span>
        </a>
        <p className="cs-note">theoldtales.vercel.app · works on laptops and phones</p>
      </section>
    </CaseStudyLayout>
  );
}
