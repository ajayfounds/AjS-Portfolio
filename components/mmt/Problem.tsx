// The problem statement on the MakeMyTrip page. The drawings are built from the
// artifact's own (the door and suitcase, the key card reader, the chat bot and
// queue), so the section sits with the boards around it.

const NAVY = "#0E365D", PLUM = "#371F30";
const LATO = "Lato, Helvetica Neue, Arial, sans-serif";

function Scene({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg className="mt-prob__art" role="img" aria-label={label} viewBox="0 0 300 172" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect width="300" height="172" fill="#E9EDF1" />
      {children}
      <path d="M0 156H300" stroke={NAVY} strokeWidth="2.6" />
    </svg>
  );
}

function AtHome() {
  return (
    <Scene label="At home, a coat and a packed suitcase by the door. The phone says Confirmed.">
      <g transform="translate(16 16)">
        <rect x="24" y="8" width="72" height="132" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.8" />
        <path d="M36 22H84V66H36ZM36 80H84V126H36Z" stroke="#CFE3F8" strokeWidth="3" />
        <circle cx="86" cy="76" r="4" fill={NAVY} />
        <path d="M116 22H156" stroke={NAVY} strokeWidth="2.8" />
        <path d="M136 20V28" stroke={PLUM} strokeWidth="2.6" />
        <path d="M130 30L120 34L109 66L118 69L122 58V86H152V58L156 69L165 66L154 34L144 30C141 36 133 36 130 30Z" fill="#FF684A" stroke={PLUM} strokeWidth="2.6" />
        <path d="M137 38V86" stroke={PLUM} strokeWidth="2.2" />
        <rect x="112" y="100" width="52" height="38" rx="5" fill="#0088FF" stroke={PLUM} strokeWidth="2.6" />
        <path d="M129 100V93H147V100M124 105V133M152 105V133" stroke={PLUM} strokeWidth="2.6" />
      </g>
      <g transform="translate(206 0)">
        <rect y="26" width="74" height="112" rx="10" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.8" />
        <path d="M28 34H46" stroke={NAVY} strokeWidth="3" />
        <circle cx="37" cy="66" r="14" fill="#6F8296" />
        <path d="M31 66l4 4 8-9" stroke="#FFFFFF" strokeWidth="3.2" />
        <text x="37" y="100" fill="#0A0A0A" fontFamily={LATO} fontSize="12.5" fontWeight="900" textAnchor="middle">Confirmed</text>
        <rect x="16" y="112" width="42" height="7" rx="3.5" fill="#E5E5E5" />
      </g>
    </Scene>
  );
}

function AtHotel() {
  return (
    <Scene label="A hotel room door. The reader shows a cross: key card not accepted.">
      <path d="M66 156V22H234V156" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.8" />
      <path d="M178 40H216V88H178ZM178 102H216V142H178Z" stroke="#CFE3F8" strokeWidth="3" />
      <g transform="translate(78 26) scale(.52)">
        <rect x="6" y="6" width="104" height="224" rx="10" fill="#15457C" stroke={NAVY} strokeWidth="5" />
        <circle cx="58" cy="48" r="21" fill="#FFFFFF" stroke="#7FB2E6" strokeWidth="4" />
        <path d="M50 40L66 56M66 40L50 56" stroke="#C10007" strokeWidth="6" />
        <path d="M30 92H86" stroke="#7FB2E6" strokeWidth="6" />
        <path d="M58 176H142" stroke={NAVY} strokeWidth="17" />
        <path d="M58 176H142" stroke="#CFE3F8" strokeWidth="8" />
        <circle cx="58" cy="176" r="19" fill={NAVY} stroke="#7FB2E6" strokeWidth="4" />
        <g transform="translate(78 78) rotate(9)">
          <rect width="98" height="64" rx="6" fill="#FF684A" stroke={PLUM} strokeWidth="5" />
          <path d="M12 18H86" stroke={PLUM} strokeWidth="8" />
          <path d="M14 40H50M14 51H36" stroke={PLUM} strokeWidth="4.5" />
        </g>
      </g>
    </Scene>
  );
}

function ThatNight() {
  return (
    <Scene label="A chat bot, and a queue of six people waiting. The guest is last.">
      <path d="M24 24H164A10 10 0 0 1 174 34V68A10 10 0 0 1 164 78H54L38 92V78H34A10 10 0 0 1 24 68Z" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.6" />
      <text x="38" y="48" fill="#0A0A0A" fontFamily={LATO} fontSize="13" fontWeight="700">Hi. How can I help?</text>
      <rect x="38" y="57" width="70" height="12" rx="6" fill="#E5E5E5" />
      <path d="M230 42V28M212 42H248A8 8 0 0 1 256 50V74A8 8 0 0 1 248 82H212A8 8 0 0 1 204 74V50A8 8 0 0 1 212 42Z" fill="#FFFFFF" stroke={NAVY} strokeWidth="2.8" />
      <circle cx="230" cy="24" r="4" fill={NAVY} />
      <path d="M220 58v5M240 58v5M221 72H239" stroke={NAVY} strokeWidth="3" />
      {[44, 76, 108, 140, 172, 204].map((x) => (
        <g key={x} fill={x === 204 ? "#FF684A" : "#FFFFFF"} stroke={NAVY} strokeWidth="2.4">
          <circle cx={x} cy="126" r="10" />
          <path d={`M${x - 13} 156C${x - 13} 144 ${x + 13} 144 ${x + 13} 156`} />
        </g>
      ))}
    </Scene>
  );
}

const scenes = [
  { k: "Before leaving home", art: <AtHome />, t: "The booking says Confirmed", d: "They’ve paid, so they pack and go." },
  { k: "At the hotel", art: <AtHotel />, t: "There’s no room", d: "The hotel let it go, and the guest may not have been told." },
  { k: "That night", art: <ThatNight />, t: "Help starts with a bot or a queue", d: "Finding another room isn’t the first step." }
];

export default function Problem() {
  return (
    <div className="mt-prob">
      <div className="mt-prob__top">
        <h2 className="mt-prob__s">
          A guest who prepaid may not learn the room is gone until they reach the desk. Then they have to chase someone
          to find another that night.
        </h2>
        <p className="mt-prob__src">Drawn from 42 public accounts. I haven’t inspected the live app.</p>
        <ol className="mt-prob__scenes">
          {scenes.map((s) => (
            <li key={s.k}>
              <p className="mt-prob__k">{s.k}</p>
              {s.art}
              <div>
                <h3 className="mt-prob__t">{s.t}</h3>
                <p className="mt-prob__d">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-prob__band">
        <div>
          <p className="mt-prob__bk">How might we</p>
          <p className="mt-prob__hmw">
            … tell a guest the truth about their room before they travel, and if it’s gone, get them into another the
            same night?
          </p>
        </div>
        <div>
          <p className="mt-prob__bk">What I’d aim for, still to test</p>
          <ul className="mt-prob__aims">
            <li><b>24 hours</b> or more of warning before arrival</li>
            <li><b>2 hours</b> at most from refused to in a room</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
