// Small drawings of each service, in the brand turquoise and dark green.
const INK = '#032824';
const TEAL = '#18c6b5';
const SOFT = '#cdf1ee';

const ART: Record<string, JSX.Element> = {
  // A browser window with a landing page
  site: (
    <>
      <rect x="10" y="18" width="140" height="104" rx="10" fill="#fff" stroke={INK} strokeWidth="3" />
      <path d="M10 40h140" stroke={INK} strokeWidth="3" />
      <circle cx="24" cy="29" r="3" fill={TEAL} /><circle cx="35" cy="29" r="3" fill={TEAL} /><circle cx="46" cy="29" r="3" fill={TEAL} />
      <rect x="24" y="52" width="60" height="9" rx="4.5" fill={INK} />
      <rect x="24" y="68" width="48" height="6" rx="3" fill="#b9c4c2" />
      <rect x="24" y="86" width="40" height="16" rx="8" fill={TEAL} />
      <rect x="96" y="52" width="40" height="56" rx="6" fill={SOFT} />
    </>
  ),
  // A search bar with a first-place result
  search: (
    <>
      <rect x="10" y="18" width="140" height="30" rx="15" fill="#fff" stroke={INK} strokeWidth="3" />
      <circle cx="132" cy="32" r="6" fill="none" stroke={INK} strokeWidth="3" /><path d="M128 37l-5 5" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <rect x="10" y="62" width="140" height="30" rx="8" fill={TEAL} />
      <text x="136" y="82" textAnchor="middle" fontSize="15" fontWeight="700" fill={INK}>1</text>
      <rect x="40" y="72" width="76" height="8" rx="4" fill={INK} />
      <rect x="10" y="100" width="140" height="22" rx="8" fill="#fff" />
      <rect x="62" y="107" width="72" height="7" rx="3.5" fill="#b9c4c2" />
    </>
  ),
  // Lead cards arranged in pipeline columns
  crm: (
    <>
      {[10, 58, 106].map((x, col) => (
        <g key={x}>
          <rect x={x} y="18" width="44" height="104" rx="8" fill="#fff" />
          <rect x={x + 8} y="27" width="28" height="6" rx="3" fill={INK} />
          {Array.from({ length: 3 - col }, (_, i) => (
            <g key={i}>
              <rect x={x + 6} y={42 + i * 25} width="32" height="20" rx="5" fill={col === 0 ? SOFT : TEAL} />
              <circle cx={x + 30} cy={52 + i * 25} r="4" fill={INK} />
            </g>
          ))}
        </g>
      ))}
    </>
  ),
  // A friendly robot
  agent: (
    <>
      <path d="M80 22v18" stroke={INK} strokeWidth="4" /><circle cx="80" cy="18" r="7" fill={TEAL} />
      <rect x="34" y="40" width="92" height="76" rx="26" fill={INK} />
      <rect x="22" y="64" width="12" height="28" rx="6" fill={TEAL} /><rect x="126" y="64" width="12" height="28" rx="6" fill={TEAL} />
      <circle cx="62" cy="72" r="9" fill={TEAL} /><circle cx="98" cy="72" r="9" fill={TEAL} />
      <path d="M62 94q18 12 36 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  // A chat: customer question, automatic reply
  whatsapp: (
    <>
      <path d="M60 20h82a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8H72l-14 12V28a8 8 0 0 1 2-8z" fill="#fff" />
      <rect x="76" y="34" width="60" height="7" rx="3.5" fill="#b9c4c2" /><rect x="94" y="49" width="42" height="7" rx="3.5" fill="#b9c4c2" />
      <path d="M18 76h80a8 8 0 0 1 8 8v46l-14-12H18a8 8 0 0 1-8-8V84a8 8 0 0 1 8-8z" fill="#25d366" />
      <path d="M26 97l7 7 12-14M42 101l3 3 12-14" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="66" y="94" width="28" height="7" rx="3.5" fill={INK} />
    </>
  ),
  // Systems connected to one another
  flow: (
    <>
      <path d="M118 36H80v68H42M80 70h38" fill="none" stroke={INK} strokeWidth="4" strokeDasharray="7 6" />
      <rect x="112" y="18" width="38" height="36" rx="10" fill={INK} /><path d="M122 30h18v13h-18zM122 31l9 7 9-7" fill="none" stroke={TEAL} strokeWidth="2.5" />
      <rect x="112" y="52" width="38" height="36" rx="10" fill={TEAL} /><path d="M123 62h16M123 70h16M123 78h10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <rect x="10" y="86" width="38" height="36" rx="10" fill={INK} /><path d="M20 104l7 7 12-14" fill="none" stroke={TEAL} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="80" cy="70" r="12" fill="#fff" stroke={TEAL} strokeWidth="4" />
    </>
  ),
  // A vertical video with a play button
  video: (
    <>
      <rect x="46" y="10" width="68" height="120" rx="12" fill={INK} />
      <circle cx="80" cy="62" r="20" fill={TEAL} /><path d="M74 52l18 10-18 10z" fill={INK} />
      <rect x="56" y="104" width="34" height="6" rx="3" fill="#fff" /><rect x="56" y="115" width="48" height="5" rx="2.5" fill="#6d8581" />
      <path d="M134 44c-6-9-20-1 0 14 20-15 6-23 0-14z" fill="#ff5c7a" />
      <path d="M24 28l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={TEAL} />
    </>
  ),
};

const ServiceArt = ({ name }: { name: string }) => (
  <svg className="lm-object" viewBox="0 0 160 140" aria-hidden="true">
    {ART[name]}
  </svg>
);

export default ServiceArt;
