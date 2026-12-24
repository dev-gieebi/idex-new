import s from './ServiceIllustration.module.css';

// Une illustration par service (viewBox 400 × 300), dans la palette du site.
// Chaque scène a un détail animé : .float (va-et-vient), .run (trajet en boucle),
// .spin (rotation), .swing (balancier), .grow (barre qui se remplit), .eq (égaliseur), .blink.

const INK = '#0c110e';
const INK2 = '#151c17';
const LINE = '#2a352c';
const LIME = '#8cc53a';
const DEEP = '#17351f';
const MIST = '#f1f5ea';
const PALE = '#dfe9d0';
const GREY = '#a9b3aa';
const ALERT = '#e8a33d';

const Gear = ({ cx, cy, r, fill, hole, className = s.spin, teeth = 8 }) => (
  <g className={className}>
    {Array.from({ length: teeth }, (_, i) => (
      <rect key={i} x={cx - r * 0.2} y={cy - r * 1.3} width={r * 0.4} height={r * 2.6} rx={r * 0.08} fill={fill} transform={`rotate(${(i * 180) / teeth} ${cx} ${cy})`} />
    ))}
    <circle cx={cx} cy={cy} r={r} fill={fill} />
    <circle cx={cx} cy={cy} r={r * 0.4} fill={hole} />
  </g>
);

const SCENES = {
  // Audit : une loupe passe sur la baie et repère un point faible ; la liste se coche.
  'audit-diagnostic-et-preconisations': {
    bg: MIST,
    art: (
      <>
        <rect y="244" width="400" height="56" fill={PALE} />
        <rect x="160" y="66" width="104" height="178" rx="12" fill={DEEP} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="172" y={80 + i * 40} width="80" height="28" rx="5" fill={INK} />
            <rect x="182" y={89 + i * 40} width="30" height="10" rx="3" fill={LINE} />
            <circle cx="228" cy={94 + i * 40} r="4" fill={i === 2 ? ALERT : LIME} />
            <circle cx="241" cy={94 + i * 40} r="4" fill={LIME} />
          </g>
        ))}
        <rect x="36" y="104" width="92" height="124" rx="10" fill="#fff" stroke={INK} strokeWidth="3" />
        <rect x="62" y="94" width="40" height="18" rx="5" fill={INK} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <path d={`M52 ${140 + i * 28}l7 7 13-14`} fill="none" stroke={LIME} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="82" y={137 + i * 28} width="34" height="8" rx="4" fill={GREY} />
          </g>
        ))}
        <g className={s.float} style={{ '--dx': '-46px', '--dy': '-20px', '--t': '4.2s' }}>
          <circle cx="262" cy="176" r="44" fill="#fff" opacity=".45" stroke={INK} strokeWidth="9" />
          <path d="M294 208l42 42" stroke={INK} strokeWidth="15" strokeLinecap="round" />
          <circle cx="250" cy="166" r="7" fill={ALERT} />
        </g>
      </>
    ),
  },

  // Gestion du parc : trois postes étiquetés ; une ligne d'inventaire les balaie.
  'gestion-du-parc-informatique-et-telecom': {
    bg: DEEP,
    art: (
      <>
        <rect x="24" y="214" width="352" height="14" rx="5" fill={INK} />
        <rect x="44" y="228" width="10" height="50" fill={INK} />
        <rect x="346" y="228" width="10" height="50" fill={INK} />
        {[40, 148, 256].map((x, i) => (
          <g key={x}>
            <rect x={x} y="104" width="104" height="72" rx="8" fill={MIST} />
            <rect x={x + 8} y="112" width="88" height="54" rx="4" fill={INK2} />
            <rect x={x + 16} y={140 - i * 6} width="14" height={18 + i * 6} rx="2" fill={LIME} />
            <rect x={x + 36} y={130 + i * 4} width="14" height={28 - i * 4} rx="2" fill="#fff" />
            <rect x={x + 56} y="124" width="14" height="34" rx="2" fill={LIME} opacity=".6" />
            <rect x={x + 46} y="176" width="12" height="24" fill={INK} />
            <rect x={x + 30} y="198" width="44" height="10" rx="4" fill={INK} />
            <rect x={x + 74} y="92" width="34" height="20" rx="4" fill={LIME} />
            <rect x={x + 80} y="99" width="22" height="5" rx="2.5" fill={INK} />
          </g>
        ))}
        <rect x="300" y="188" width="44" height="24" rx="6" fill={INK} />
        <rect x="306" y="193" width="32" height="6" rx="3" fill={GREY} />
        <g className={s.run} style={{ '--dx': '320px', '--t': '3.6s' }}>
          <rect x="34" y="84" width="5" height="130" rx="2.5" fill={LIME} />
          <rect x="30" y="84" width="13" height="130" fill={LIME} opacity=".18" />
        </g>
      </>
    ),
  },

  // Administration systèmes : deux serveurs, un tableau de supervision dont l'aiguille oscille.
  'administration-systemes': {
    bg: INK2,
    art: (
      <>
        {[[44, 78, 172], [124, 100, 150]].map(([x, y, h], k) => (
          <g key={x}>
            <rect x={x} y={y} width="70" height={h} rx="9" fill={LINE} />
            {Array.from({ length: Math.floor((h - 20) / 26) }, (_, i) => (
              <g key={i}>
                <rect x={x + 9} y={y + 12 + i * 26} width="52" height="18" rx="4" fill={INK} />
                <circle className={s.blink} style={{ '--t': `${1.6 + ((i + k) % 3) * 0.5}s` }} cx={x + 52} cy={y + 21 + i * 26} r="3.5" fill={LIME} />
              </g>
            ))}
          </g>
        ))}
        <path d="M194 160h36" stroke={LIME} strokeWidth="3" strokeDasharray="5 6" />
        <rect x="232" y="70" width="140" height="132" rx="14" fill={MIST} />
        <path d="M262 168a40 40 0 0180 0" fill="none" stroke={DEEP} strokeWidth="12" strokeLinecap="round" />
        <path d="M262 168a40 40 0 0152-38" fill="none" stroke={LIME} strokeWidth="12" strokeLinecap="round" />
        <g className={s.swing} style={{ '--a': '38deg', '--t': '2.8s' }}>
          <path d="M302 168l0-34" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        </g>
        <circle cx="302" cy="168" r="8" fill={INK} />
        <rect x="252" y="184" width="100" height="8" rx="4" fill={GREY} />
        <path d="M262 236a30 30 0 0150-12M342 236a30 30 0 01-50 12" fill="none" stroke={LIME} strokeWidth="5" strokeLinecap="round" />
        <path d="M312 216l2 10-10 0M292 256l-2-10 10 0" fill="none" stroke={LIME} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },

  // Maintenance : un ordinateur ouvert ; la clé tourne pendant que la mise à jour avance.
  'maintenance-logicielle-et-materielle': {
    bg: LIME,
    art: (
      <>
        <rect x="96" y="58" width="188" height="128" rx="12" fill={INK} />
        <rect x="108" y="70" width="164" height="104" rx="5" fill={MIST} />
        <path d="M190 92l24 42h-48z" fill={DEEP} />
        <rect x="188" y="106" width="4" height="14" rx="2" fill={MIST} />
        <circle cx="190" cy="126" r="2.5" fill={MIST} />
        <rect x="132" y="150" width="116" height="10" rx="5" fill={PALE} />
        <rect className={s.grow} style={{ '--t': '3.2s' }} x="132" y="150" width="116" height="10" rx="5" fill={LIME} />
        <path d="M74 186h232l-18 26H92z" fill={DEEP} />
        <rect x="166" y="194" width="48" height="8" rx="4" fill={INK} />
        <rect y="246" width="400" height="54" fill="#7db42e" />
        <g transform="rotate(-8 90 256)">
          <rect x="36" y="250" width="58" height="14" rx="7" fill="#fff" />
          <rect x="92" y="254" width="62" height="6" rx="3" fill={INK} />
        </g>
        <g className={s.swing} style={{ '--a': '-28deg', '--t': '2.4s', transformOrigin: '326px 214px' }}>
          <rect x="318" y="140" width="16" height="84" rx="8" fill={INK} />
          <circle cx="326" cy="132" r="22" fill={INK} />
          <rect x="318" y="104" width="16" height="22" fill={LIME} />
        </g>
      </>
    ),
  },

  // Virtualisation : un serveur physique porte plusieurs machines virtuelles qui flottent.
  'virtualisation-vmware-et-hyper-v': {
    bg: MIST,
    art: (
      <>
        <rect y="250" width="400" height="50" fill={PALE} />
        <rect x="112" y="200" width="176" height="50" rx="10" fill={DEEP} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={128 + i * 18} y="214" width="8" height="22" rx="2" fill={INK} />)}
        <circle cx="252" cy="225" r="6" fill={LIME} />
        <circle cx="270" cy="225" r="6" fill={LIME} />
        <path d="M150 198v-14M200 198v-14M250 198v-14" stroke={DEEP} strokeWidth="3" strokeDasharray="4 5" />
        {[
          { y: 140, w: 220, fill: LIME, c: s.float, d: '0s' },
          { y: 92, w: 180, fill: '#fff', c: s.float, d: '-1s' },
          { y: 46, w: 140, fill: INK, c: s.float, d: '-2s' },
        ].map((v, i) => (
          <g key={i} className={v.c} style={{ '--dx': '0px', '--dy': '-8px', '--t': '3s', animationDelay: v.d }}>
            <rect x={200 - v.w / 2} y={v.y} width={v.w} height="38" rx="9" fill={v.fill} stroke={INK} strokeWidth={v.fill === '#fff' ? 3 : 0} />
            <rect x={212 - v.w / 2} y={v.y + 11} width="22" height="16" rx="3" fill={v.fill === INK ? LIME : INK} />
            <rect x={242 - v.w / 2} y={v.y + 15} width={v.w - 90} height="8" rx="4" fill={v.fill === INK ? LINE : v.fill === LIME ? DEEP : GREY} />
          </g>
        ))}
      </>
    ),
  },

  // Formation : un tableau, l'intervenant et son groupe ; la baguette désigne le graphique.
  'formation-et-assistance-aux-utilisateurs': {
    bg: DEEP,
    art: (
      <>
        <path d="M150 196l-18 62M300 196l18 62" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <rect x="118" y="44" width="214" height="152" rx="10" fill={MIST} />
        <path d="M142 172h168" stroke={INK} strokeWidth="3" />
        {[[154, 46], [184, 74], [214, 58], [244, 96], [274, 112]].map(([x, h], i) => (
          <rect key={x} x={x} y={172 - h} width="20" height={h} rx="3" fill={i === 4 ? LIME : DEEP} />
        ))}
        <rect x="142" y="58" width="80" height="10" rx="5" fill={INK} />
        <rect x="48" y="150" width="52" height="96" rx="22" fill={LIME} />
        <circle cx="74" cy="126" r="20" fill="#fff" />
        <g className={s.swing} style={{ '--a': '-14deg', '--t': '2.6s', transformOrigin: '96px 170px' }}>
          <path d="M96 170l170-52" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </g>
        {[178, 230, 282, 334].map((x, i) => (
          <g key={x}>
            <path d={`M${x - 24} 300a24 24 0 0148 0z`} fill={i % 2 ? INK : LINE} />
            <circle cx={x} cy="262" r="15" fill={i % 2 ? '#fff' : PALE} />
          </g>
        ))}
      </>
    ),
  },

  // Conduite de projets : planning en barres ; la dernière tâche avance jusqu'au drapeau.
  'conduite-de-projets': {
    bg: PALE,
    art: (
      <>
        <rect x="40" y="58" width="320" height="186" rx="14" fill="#fff" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${130 + i * 46} 76v152`} stroke={MIST} strokeWidth="2" />)}
        {[[130, 110, DEEP], [190, 96, DEEP], [236, 84, LIME]].map(([x, w, c], i) => (
          <g key={i}>
            <rect x="58" y={86 + i * 34} width="52" height="12" rx="6" fill={GREY} />
            <rect x={x} y={82 + i * 34} width={w} height="20" rx="6" fill={c} />
          </g>
        ))}
        <rect x="58" y="188" width="52" height="12" rx="6" fill={GREY} />
        <rect x="150" y="184" width="170" height="20" rx="6" fill={MIST} />
        <rect className={s.grow} style={{ '--t': '3.4s' }} x="150" y="184" width="170" height="20" rx="6" fill={LIME} />
        <path d="M216 120l10 10-10 10-10-10z" fill={INK} />
        <path d="M336 214V30" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M339 34h46l-12 16 12 16h-46z" fill={LIME} />
        <path d="M339 34h12v32h-12z" fill={DEEP} />
      </>
    ),
  },

  // Développement logiciel : du code et deux engrenages qui tournent (l'automatisation).
  'developpement-de-solutions-logicielles': {
    bg: INK,
    art: (
      <>
        <rect x="40" y="52" width="250" height="180" rx="14" fill={INK2} stroke={LINE} strokeWidth="2" />
        <path d="M40 84h250" stroke={LINE} strokeWidth="2" />
        {[60, 76, 92].map((x) => <circle key={x} cx={x} cy="68" r="5" fill={LINE} />)}
        <path d="M118 112l-30 30 30 30M190 112l30 30-30 30M168 104l-28 76" fill="none" stroke={LIME} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="62" y="196" width="90" height="9" rx="4.5" fill={LINE} />
        <rect x="160" y="196" width="60" height="9" rx="4.5" fill={GREY} opacity=".5" />
        <rect x="62" y="212" width="130" height="9" rx="4.5" fill={LINE} />
        <Gear cx={318} cy={200} r={38} fill={LIME} hole={INK} />
        <Gear cx={346} cy={110} r={22} fill="#fff" hole={INK} className={s.spinBack} />
      </>
    ),
  },

  // Sites web : la même page sur ordinateur et sur téléphone ; le curseur va vers le bouton.
  'creation-et-gestion-de-sites-web': {
    bg: LIME,
    art: (
      <>
        <rect x="30" y="44" width="262" height="190" rx="14" fill="#fff" stroke={INK} strokeWidth="3" />
        <path d="M30 74h262" stroke={INK} strokeWidth="3" />
        {[48, 62, 76].map((x) => <circle key={x} cx={x} cy="59" r="4.5" fill={INK} />)}
        <rect x="104" y="52" width="140" height="14" rx="7" fill={MIST} />
        <rect x="48" y="88" width="226" height="82" rx="10" fill={DEEP} />
        <rect x="64" y="104" width="110" height="12" rx="6" fill="#fff" />
        <rect x="64" y="124" width="80" height="12" rx="6" fill="#fff" opacity=".7" />
        <rect x="64" y="146" width="58" height="14" rx="7" fill={LIME} />
        {[48, 126, 204].map((x) => <rect key={x} x={x} y="182" width="70" height="38" rx="6" fill={MIST} />)}
        <rect x="262" y="104" width="96" height="172" rx="16" fill={INK} />
        <rect x="271" y="122" width="78" height="134" rx="7" fill={MIST} />
        <rect x="279" y="130" width="62" height="40" rx="5" fill={DEEP} />
        <rect x="279" y="178" width="46" height="7" rx="3.5" fill={INK} />
        <rect x="279" y="192" width="62" height="20" rx="4" fill="#fff" />
        <rect x="279" y="218" width="62" height="20" rx="4" fill="#fff" />
        <g className={s.float} style={{ '--dx': '-62px', '--dy': '-30px', '--t': '3.4s' }}>
          <path d="M150 182l0 34 9-9 8 17 7-3-8-17 13 0z" fill={INK} stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      </>
    ),
  },

  // Adresses mail : une enveloppe à votre nom ; l'avion en papier part.
  'adresses-mail-professionnelles': {
    bg: MIST,
    art: (
      <>
        <rect y="252" width="400" height="48" fill={PALE} />
        <rect x="96" y="104" width="208" height="134" rx="12" fill="#fff" stroke={INK} strokeWidth="3" />
        <path d="M100 112l100 70 100-70" fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M100 234l72-56M300 234l-72-56" stroke={GREY} strokeWidth="3" />
        <circle cx="300" cy="104" r="34" fill={LIME} />
        <circle cx="300" cy="104" r="11" fill="none" stroke={INK} strokeWidth="5" />
        <path d="M311 98v12a7 7 0 0014 0v-6a25 25 0 10-10 20" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M44 82c40 10 70 6 92-14" fill="none" stroke={DEEP} strokeWidth="3" strokeDasharray="5 7" />
        <g className={s.run} style={{ '--dx': '220px', '--dy': '-56px', '--t': '4.4s' }}>
          <path d="M120 64l48-24-16 46-8-14z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M144 72l24-32" stroke={INK} strokeWidth="3" />
        </g>
      </>
    ),
  },

  // Sécurité et réseaux : le pare-feu bloque les paquets suspects et laisse passer les vôtres.
  'securite-et-reseaux': {
    bg: DEEP,
    art: (
      <>
        {[0, 1, 2, 3, 4, 5].map((r) => [0, 1].map((c) => (
          <rect key={`${r}${c}`} x={174 + c * 28 - (r % 2) * 14} y={92 + r * 26} width="26" height="22" rx="3" fill={(r + c) % 2 ? LIME : '#5f8f2b'} />
        )))}
        <path d="M200 26l42 14v26c0 22-18 36-42 44-24-8-42-22-42-44V40z" fill="#fff" />
        <path d="M184 64l11 11 22-22" fill="none" stroke={DEEP} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        {[[54, 120], [44, 200], [100, 250]].map(([x, y]) => (
          <g key={x}><path d={`M${x} ${y}L156 ${168}`} stroke={INK} strokeWidth="3" /><circle cx={x} cy={y} r="14" fill={INK} stroke={GREY} strokeWidth="3" /></g>
        ))}
        {[[340, 110], [356, 190], [300, 254]].map(([x, y]) => (
          <g key={x}><path d={`M244 168L${x} ${y}`} stroke="#fff" strokeOpacity=".5" strokeWidth="3" /><rect x={x - 16} y={y - 12} width="32" height="24" rx="5" fill="#fff" /><rect x={x - 10} y={y - 6} width="20" height="12" rx="2" fill={DEEP} /></g>
        ))}
        <g className={s.run} style={{ '--dx': '92px', '--dy': '40px', '--t': '2.6s' }}>
          <circle cx="62" cy="126" r="9" fill={ALERT} />
        </g>
        <g className={s.run} style={{ '--dx': '86px', '--dy': '-50px', '--t': '2.2s', animationDelay: '-1.1s' }}>
          <circle cx="250" cy="166" r="8" fill={LIME} stroke="#fff" strokeWidth="2" />
        </g>
      </>
    ),
  },

  // Vidéosurveillance : la caméra balaie la pièce ; l'image arrive en direct sur le téléphone.
  'cameras-et-videosurveillance': {
    bg: INK2,
    art: (
      <>
        <rect width="400" height="34" fill={LINE} />
        <rect x="96" y="34" width="22" height="30" fill={GREY} />
        <g className={s.swing} style={{ '--a': '22deg', '--t': '4s', transformOrigin: '107px 64px' }}>
          <path d="M210 80L384 190 300 270z" fill={LIME} opacity=".16" />
          <rect x="82" y="56" width="120" height="46" rx="14" fill={MIST} />
          <circle cx="196" cy="79" r="18" fill={INK} />
          <circle cx="196" cy="79" r="9" fill="none" stroke={LIME} strokeWidth="4" />
          <rect x="96" y="70" width="40" height="8" rx="4" fill={GREY} />
        </g>
        <rect x="34" y="138" width="104" height="150" rx="16" fill={INK} stroke={LINE} strokeWidth="3" />
        <rect x="44" y="156" width="84" height="112" rx="6" fill={DEEP} />
        <circle cx="86" cy="208" r="14" fill={PALE} />
        <path d="M62 268a24 24 0 0148 0z" fill={PALE} />
        <circle className={s.blink} style={{ '--t': '1.2s' }} cx="56" cy="168" r="5" fill={ALERT} />
        <rect x="66" y="164" width="24" height="8" rx="4" fill={MIST} />
        <rect x="238" y="210" width="60" height="70" rx="6" fill={LINE} />
        <rect x="306" y="190" width="70" height="90" rx="6" fill={LINE} />
      </>
    ),
  },

  // Contrôle d'accès : le badge s'approche du lecteur biométrique, la porte se déverrouille.
  'controle-d-acces': {
    bg: PALE,
    art: (
      <>
        <rect y="256" width="400" height="44" fill={GREY} opacity=".5" />
        <rect x="132" y="42" width="140" height="214" rx="6" fill={INK} />
        <rect x="142" y="52" width="120" height="204" rx="4" fill={DEEP} />
        <rect x="152" y="64" width="100" height="70" rx="4" fill="#245232" />
        <circle cx="240" cy="160" r="9" fill={LIME} />
        <rect x="294" y="110" width="50" height="76" rx="10" fill={INK} />
        <path d="M309 160a10 10 0 0120 0M303 160a16 16 0 0132 0M315 160a4 4 0 018 0M305 150a18 18 0 0128 0" fill="none" stroke={LIME} strokeWidth="3" strokeLinecap="round" />
        <circle className={s.blink} style={{ '--t': '1.6s' }} cx="319" cy="124" r="5" fill={LIME} />
        <g className={s.float} style={{ '--dx': '-22px', '--dy': '-56px', '--t': '3s' }}>
          <rect x="324" y="206" width="48" height="66" rx="7" fill="#fff" stroke={INK} strokeWidth="3" />
          <rect x="336" y="218" width="24" height="22" rx="3" fill={LIME} />
          <rect x="334" y="248" width="28" height="6" rx="3" fill={INK} />
          <rect x="334" y="258" width="20" height="5" rx="2.5" fill={GREY} />
          <path d="M348 206v-18" stroke={INK} strokeWidth="3" />
        </g>
        <rect x="40" y="96" width="64" height="88" rx="8" fill="#fff" />
        {[0, 1, 2].map((i) => <rect key={i} x="52" y={110 + i * 22} width={40 - i * 8} height="9" rx="4.5" fill={i ? GREY : DEEP} />)}
      </>
    ),
  },

  // Fourniture de matériel : les cartons arrivent, l'ordinateur posé dessus est prêt.
  'fourniture-de-materiel-informatique': {
    bg: LIME,
    art: (
      <>
        <rect y="262" width="400" height="38" fill={DEEP} />
        <rect x="44" y="170" width="136" height="92" rx="4" fill="#c9a46a" />
        <rect x="44" y="170" width="136" height="18" fill="#b48f56" />
        <rect x="104" y="170" width="16" height="92" fill={MIST} opacity=".8" />
        <rect x="190" y="196" width="96" height="66" rx="4" fill="#c9a46a" />
        <rect x="230" y="196" width="14" height="66" fill={MIST} opacity=".8" />
        <g className={s.float} style={{ '--dx': '0px', '--dy': '-10px', '--t': '2.6s' }}>
          <rect x="66" y="92" width="96" height="64" rx="7" fill={INK} />
          <rect x="74" y="100" width="80" height="48" rx="3" fill={MIST} />
          <path d="M104 116l20 8-20 8z" fill={LIME} />
          <path d="M56 156h116l-10 12H66z" fill={INK2} />
        </g>
        <rect x="300" y="104" width="68" height="158" rx="10" fill={INK} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x="312" y={120 + i * 30} width="44" height="18" rx="4" fill={LINE} />)}
        <circle cx="344" cy="129" r="3.5" fill={LIME} />
        <circle cx="250" cy="150" r="30" fill="#fff" />
        <path d="M236 150l10 10 18-20" fill="none" stroke={DEEP} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },

  // Impression : l'imprimante sort les supports ; cartes de visite et gilet EPI à côté.
  'impression-de-tout-genre': {
    bg: MIST,
    art: (
      <>
        <rect y="250" width="400" height="50" fill={PALE} />
        <rect x="132" y="66" width="136" height="46" rx="6" fill={INK} />
        <rect x="148" y="40" width="104" height="34" rx="3" fill="#fff" stroke={GREY} strokeWidth="2" />
        <rect x="110" y="104" width="180" height="92" rx="16" fill={DEEP} />
        <rect x="140" y="178" width="120" height="10" rx="5" fill={INK} />
        <circle cx="262" cy="128" r="6" fill={LIME} />
        <g className={s.float} style={{ '--dx': '0px', '--dy': '26px', '--t': '2.8s' }}>
          <rect x="152" y="184" width="96" height="58" rx="3" fill="#fff" stroke={GREY} strokeWidth="2" />
          <rect x="164" y="196" width="22" height="22" rx="3" fill={LIME} />
          <rect x="194" y="198" width="42" height="7" rx="3.5" fill={INK} />
          <rect x="194" y="211" width="30" height="6" rx="3" fill={GREY} />
        </g>
        <g transform="rotate(-10 62 210)">
          <rect x="22" y="186" width="80" height="48" rx="6" fill="#fff" stroke={INK} strokeWidth="2.5" />
          <rect x="32" y="196" width="16" height="16" rx="3" fill={LIME} />
          <rect x="54" y="200" width="38" height="6" rx="3" fill={INK} />
        </g>
        <path d="M314 120l18-10h28l18 10 10 40-16 6v80h-70v-80l-16-6z" fill={LIME} />
        <path d="M346 110v136" stroke={DEEP} strokeWidth="3" />
        <rect x="314" y="176" width="64" height="10" fill="#fff" />
        <rect x="314" y="204" width="64" height="10" fill="#fff" />
      </>
    ),
  },

  // Affichage et audiovisuel : un écran dynamique ; la lecture et l'égaliseur bougent.
  'affichage-et-audiovisuel': {
    bg: INK,
    art: (
      <>
        <rect x="60" y="40" width="270" height="170" rx="12" fill={LINE} />
        <rect x="72" y="52" width="246" height="146" rx="5" fill={DEEP} />
        <g className={s.pulse} style={{ '--t': '1.8s', transformOrigin: '160px 116px' }}>
          <circle cx="160" cy="116" r="32" fill={LIME} />
          <path d="M150 100l26 16-26 16z" fill={INK} />
        </g>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} className={s.eq} style={{ '--t': `${0.9 + (i % 3) * 0.25}s`, animationDelay: `${-i * 0.17}s`, transformOrigin: `${222 + i * 14}px 170px` }} x={216 + i * 14} y={112 - (i % 3) * 12} width="9" height={58 + (i % 3) * 12} rx="3" fill={i % 2 ? '#fff' : LIME} />
        ))}
        <rect x="92" y="176" width="100" height="8" rx="4" fill={LINE} />
        <rect x="186" y="210" width="18" height="42" fill={LINE} />
        <rect x="140" y="250" width="110" height="12" rx="5" fill={LINE} />
        <rect x="344" y="118" width="40" height="110" rx="10" fill={INK2} stroke={LINE} strokeWidth="2" />
        <circle cx="364" cy="148" r="11" fill={LINE} />
        <circle cx="364" cy="196" r="16" fill={LINE} />
        <circle cx="364" cy="196" r="6" fill={LIME} />
      </>
    ),
  },
};

export const FOND_SERVICE = Object.fromEntries(Object.entries(SCENES).map(([k, v]) => [k, v.bg]));

/**
 * Illustration propre à un service. `still` : animations figées, sauf au survol
 * d'un parent `.illu-hover` (vignettes des listes).
 */
export default function ServiceIllustration({ slug, className = '', still = false }) {
  const scene = SCENES[slug];
  if (!scene) return null;
  return (
    <svg
      className={`${s.illu} ${still ? s.still : ''} ${className}`}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      style={{ background: scene.bg }}
    >
      <rect width="400" height="300" fill={scene.bg} />
      {scene.art}
    </svg>
  );
}
