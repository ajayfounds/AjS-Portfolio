// The Constraints section on the Zomato page, in the artifact's cream, white
// and mustard cards with its own dish photos. The mustard card is the one still
// open, as on the evidence board. Facts are the boards' own.

const dish = (f: string) => `/case/zomato/${f}.jpg`;

function Dishes() {
  const row = [
    { f: "chole-bhature", l: "Available", on: true },
    { f: "misal-pav", l: "Available", on: true },
    { f: "biryani", l: "Kitchen shut", on: false }
  ];
  return (
    <ul className="zo-con__dishes" aria-label="Three dishes from last night. Two can be ordered, one kitchen is shut.">
      {row.map((d) => (
        <li key={d.f} className={d.on ? undefined : "is-off"}>
          <img src={dish(d.f)} alt="" width={96} height={96} loading="lazy" decoding="async" />
          <span>{d.l}</span>
        </li>
      ))}
    </ul>
  );
}

function HostMode() {
  return (
    <div className="zo-con__host" role="img" aria-label="Host Mode is on. Where the row would be, there is nothing.">
      <p><span>Host Mode</span><i /></p>
      <div>Nothing kept, nothing shown</div>
    </div>
  );
}

function Checks() {
  return (
    <ul className="zo-con__checks">
      <li>Does it already bring viewed dishes back?</li>
      <li>How many taps to a saved dish?</li>
    </ul>
  );
}

const items = [
  {
    art: <Dishes />, who: "The restaurant", t: "A dish can be gone by tonight",
    d: "Kitchens close and run out. Someone can also be out of delivery range the next evening.",
    did: "We check that it’s open, in range, in stock and has a realistic ETA before the row shows. If nothing passes, home stays as it was.",
    to: "s-how", l: "How it works"
  },
  {
    art: <HostMode />, who: "The shared phone", t: "The person choosing may be a guest",
    d: "With Host Mode on, someone else has the phone. They shouldn’t see what the host nearly ordered.",
    did: "We record nothing and hide the row. Outside Host Mode, dishes go after seven days, or in one tap on Clear.",
    to: "s-how", l: "How it works"
  },
  {
    art: <Checks />, who: "Our access", t: "We haven’t seen the signed-in app", open: true,
    d: "Zomato’s public website doesn’t show the ordering flow, and nobody has checked it on a phone for this case study.",
    did: "Two checks come before any test. If the app already does this job, Maybes stops there.",
    to: "s-evidence", l: "Open checks"
  }
];

export default function Constraints() {
  return (
    <div className="zo-con">
      <h2 className="zo-con__h">What Maybes has to work around</h2>
      <ul className="zo-con__list">
        {items.map((c) => (
          <li key={c.t} className={c.open ? "is-open" : undefined}>
            <p className="zo-con__who">{c.who}{c.open && <span>Not checked yet</span>}</p>
            <h3 className="zo-con__t">{c.t}</h3>
            <div className="zo-con__art">{c.art}</div>
            <p className="zo-con__d">{c.d}</p>
            <div className="zo-con__did">
              <h4>What we did</h4>
              <p>{c.did}</p>
              <a href={`#${c.to}`}>{c.l}</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
