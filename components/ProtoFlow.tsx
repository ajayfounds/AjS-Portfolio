import LoopVideo from "./LoopVideo";

export type FlowNote = { t: string; d: string };

/* One core flow: a recording in the device frame on a stage in the product's own
   colour, with what to look for beside it. Files live in /public/case/<base>/flows
   as <id>.webm, <id>.mp4 and <id>-poster.webp. */
export default function ProtoFlow({ base, id, title, lead, label, notes, tone }: {
  base: string; id: string; title: string; lead?: string; label: string; notes: FlowNote[];
  tone: "rail" | "pay" | "limbo";
}) {
  const src = `/case/${base}/flows/${id}`;
  return (
    <div className="pf">
      <h3 className="cs-h3 pf__h">{title}</h3>
      {lead && <p className="pf__lead">{lead}</p>}
      <div className="pf__row">
        <div className={`pf__stage pf__stage--${tone}`}>
          <div className="pf__phone">
            <LoopVideo className="pf__screen" webm={`${src}.webm`} mp4={`${src}.mp4`} poster={`${src}-poster.webp`} label={label} />
            <img className="pf__frame" src="/case/credcare/home-frame.webp" alt="" aria-hidden="true" width={903} height={1848} loading="lazy" decoding="async" />
          </div>
        </div>
        <ol className="pf__notes">
          {notes.map((n) => (
            <li key={n.t}>
              <p className="pf__t">{n.t}</p>
              <p className="pf__d">{n.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
