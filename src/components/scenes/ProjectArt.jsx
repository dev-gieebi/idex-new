// Les 7 illustrations des réalisations, portées du code validé (constante P).
// Les éléments .mv (translation) et .mv2 (rotation) sont le détail animé de chaque scène.

const Water = () => <path d="M0 252h400v48H0z" fill="#0c110e" />;

const Windows = ({ x, y, c, r, f }) => Array.from({ length: c * r }, (_, i) => (
  <path key={i} fill={f} d={`M${x + (i % c) * 24} ${y + Math.floor(i / c) * 28}h13v16h-13z`} />
));

const Gear = ({ x, y, r, f, h }) => (
  <g className="mv2">
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x={x - r * 0.2} y={y - r * 1.28} width={r * 0.4} height={r * 2.56} fill={f} transform={`rotate(${i * 22.5} ${x} ${y})`} />
    ))}
    <circle cx={x} cy={y} r={r} fill={f} />
    <circle cx={x} cy={y} r={r * 0.42} fill={h} />
  </g>
);

const SCENES = {
  agps: () => (
    <>
      <Water />
      <path d="M92 252V92h14v160zM214 252V92h14v160zM40 80h330v16H40zM150 80l10-46 10 46zM155 36 48 82M165 36l195 46" fill="#17351f" stroke="#17351f" strokeWidth="3" />
      <g className="mv">
        <path d="M250 96h34v12h-34zM258 108v44M276 108v44" stroke="#0c110e" strokeWidth="3" fill="#0c110e" />
        <path d="M234 150h66v34h-66z" fill="#fff" />
        <path d="M245 150v34M256 150v34M267 150v34M278 150v34M289 150v34" stroke="#c9d3c0" strokeWidth="3" />
      </g>
      <path d="M262 218h66v34h-66z" fill="#17351f" />
      <path d="M330 218h56v34h-56z" fill="#fff" />
    </>
  ),
  'tivoli-rivoli': () => (
    <>
      <path d="M0 214h400v86H0z" fill="#dfe9d0" />
      <path d="M0 214h400v12H0z" fill="#fff" />
      <ellipse cx="200" cy="214" rx="122" ry="13" fill="#0c110e" />
      <g className="mv">
        <path d="M96 206a104 104 0 01208 0z" fill="#8cc53a" />
        <path d="M122 190a80 80 0 0142-56" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" />
        <circle cx="200" cy="94" r="11" fill="#8cc53a" />
      </g>
      <path d="M50 118v96M38 118v30q12 14 24 0v-30M350 118q-18 34 0 56v40" stroke="#fff" strokeWidth="6" fill="none" />
    </>
  ),
  'obi-auto': () => (
    <>
      <Gear x={318} y={96} r={46} f="#8cc53a" h="#dfe9d0" />
      <Water />
      <g className="mv">
        <path d="M42 222v-34q4-18 30-22l42-6 44-40q8-7 22-7h72q16 0 26 10l34 36 26 6q22 6 22 28v29z" fill="#17351f" />
        <path d="M138 160l34-29q5-4 13-4h18v33zM214 127h34q9 0 15 6l25 27h-74z" fill="#fff" />
        <g fill="#0c110e"><circle cx="112" cy="224" r="31" /><circle cx="292" cy="224" r="31" /></g>
        <g fill="#a9b3aa"><circle cx="112" cy="224" r="14" /><circle cx="292" cy="224" r="14" /></g>
      </g>
    </>
  ),
  'gicos-group': () => (
    <>
      <Water />
      <path d="M210 252V120h140v132z" fill="#fff" />
      <Windows x={226} y={136} c={5} r={4} f="#17351f" />
      <path d="M96 252V52h14v200zM40 52h270v12H40zM103 22l70 32M103 22 52 54" fill="#0c110e" stroke="#0c110e" strokeWidth="4" />
      <path d="M44 64h34v26H44z" fill="#17351f" />
      <g className="mv">
        <path d="M200 64v40" stroke="#0c110e" strokeWidth="3" />
        <path d="M180 104h40v12h-40z" fill="#17351f" />
      </g>
    </>
  ),
  'dsv-immo': () => (
    <>
      <Water />
      <path d="M46 252V112h96v140z" fill="#8cc53a" />
      <Windows x={60} y={130} c={3} r={4} f="#17351f" />
      <path d="M160 252V62h106v190z" fill="#fff" />
      <Windows x={177} y={80} c={3} r={6} f="#8cc53a" />
      <g className="mv">
        <path d="M284 252v-84l42-36 42 36v84z" fill="#d5dfc8" />
        <path d="M312 252v-42h28v42z" fill="#17351f" />
      </g>
    </>
  ),
  adie: () => (
    <>
      <circle cx="200" cy="154" r="104" fill="#17351f" />
      <g className="mv2">
        <path d="M200 50v208M96 154h208M200 50q-88 104 0 208M200 50q88 104 0 208" stroke="#8cc53a" strokeWidth="3" fill="none" />
      </g>
      <g className="mv">
        <path d="M180 236q-10-104 112-128 14 122-112 128z" fill="#8cc53a" />
        <path d="M172 252q32-74 92-116" stroke="#fff" strokeWidth="5" fill="none" />
      </g>
    </>
  ),
  'sta-sarl': () => (
    <>
      <Gear x={150} y={164} r={74} f="#17351f" h="#8cc53a" />
      <Gear x={286} y={98} r={44} f="#fff" h="#8cc53a" />
    </>
  ),
};

export default function ProjectArt({ slug, className, slice = true }) {
  const Scene = SCENES[slug];
  return (
    <svg className={className} viewBox="0 0 400 300" preserveAspectRatio={slice ? 'xMidYMid slice' : 'xMidYMid meet'} aria-hidden="true" focusable="false">
      {Scene ? <Scene /> : null}
    </svg>
  );
}
