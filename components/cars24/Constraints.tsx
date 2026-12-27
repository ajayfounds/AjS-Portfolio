// The Constraints section on the Cars24 page: three hairline columns, each with
// a small wireframe like the audit's. Amber marks the limit, blue marks what the
// redesign does about it, as everywhere else on the page.

const items = [
  {
    own: "Owned by Ops", t: "Plans are pitched at the doorstep",
    d: "13 of 22 seller-side 1-star reviews I sampled mention a plan or fee. No screen can stop a sales pitch.",
    did: "Put every cost in one summary before booking, and wrote a recommendation to Ops for the rest.",
    art: (
      <div className="c24-wf c24-con__wf" role="img" aria-label="On the phone, one cost summary. At the doorstep, a plan pitch no screen controls.">
        <span className="c24-con__mine"><em>All costs</em><span className="c24-wf__line" /><span className="c24-wf__line c24-wf__line--s" /></span>
        <span className="c24-con__cut"><em>the doorstep</em></span>
        <span className="c24-wf__hit c24-con__lim">Plan pitch</span>
      </div>
    )
  },
  {
    own: "Owned by the business", t: "Cars24 needs the seller’s number",
    d: "That’s how it arranges an inspection, so taking the login gate out wasn’t my call.",
    did: "Moved the gate after the condition check, said what it’s for, and left the optional box unticked.",
    art: (
      <div className="c24-wf c24-con__wf" role="img" aria-label="The condition check comes first, then the phone number, then one unticked optional box.">
        <span className="c24-con__mine c24-con__mine--row"><b /><em>Condition check</em></span>
        <span className="c24-wf__hit c24-con__lim c24-con__lim--field">Phone number</span>
        <span className="c24-con__opt"><i /><em>WhatsApp, optional</em></span>
        <span className="c24-wf__btn" />
      </div>
    )
  },
  {
    own: "Down to the pricing model", t: "The model may not explain its own price",
    d: "An itemised offer needs a ₹ amount for each finding. I couldn’t confirm the pricing model can give one.",
    did: "Planned that screen for Phase 3, so the other fixes don’t wait for it.",
    art: (
      <div className="c24-wf c24-con__wf" role="img" aria-label="An offer with three findings. The rupee amount beside each one is unknown.">
        <span className="c24-con__row"><em>Repaint</em><b>₹ ?</b></span>
        <span className="c24-con__row"><em>CNG kit</em><b>₹ ?</b></span>
        <span className="c24-con__row"><em>Accident</em><b>₹ ?</b></span>
        <span className="c24-con__mine c24-con__mine--tag"><em>Phase 3</em></span>
      </div>
    )
  }
];

export default function Constraints() {
  return (
    <ul className="c24-con">
      {items.map((c) => (
        <li key={c.t}>
          {c.art}
          <p className="c24-at">{c.own}</p>
          <h3 className="c24-causes2__t">{c.t}</h3>
          <p className="c24-con__d">{c.d}</p>
          <p className="c24-con__did"><span>What I did</span>{c.did}</p>
        </li>
      ))}
    </ul>
  );
}
