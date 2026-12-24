import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { useLibrevilleClock } from '../../hooks/useLibrevilleClock';
import { prefersReducedMotion } from '../../hooks/useReducedMotion';
import s from './LibrevilleScene.module.css';

// Ciel selon l'heure réelle de Libreville (aplats de la palette, sans dégradé).
const CIELS = {
  matin: { ciel: '#f1f5ea', astre: '#8cc53a', ay: 250, ax: 220 },
  jour: { ciel: '#dfe9d0', astre: '#fff', ay: 90, ax: 700 },
  soir: { ciel: '#7db42e', astre: '#f1f5ea', ay: 230, ax: 1180 },
  nuit: { ciel: '#0c110e', astre: '#f1f5ea', ay: 110, ax: 1080 },
};
export const moment = (h) => (h >= 5 && h < 9 ? 'matin' : h >= 9 && h < 17 ? 'jour' : h >= 17 && h < 19 ? 'soir' : 'nuit');

/** Front de mer de Libreville en 4 plans qui glissent à des vitesses différentes. */
export default function LibrevilleScene({ className = '' }) {
  const ref = useRef(null);
  const clock = useLibrevilleClock();
  const m = moment(clock ? clock.heure : 12);
  const c = CIELS[m];
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    [['.p1', -4], ['.p2', -10], ['.p3', -18], ['.p4', -30]].forEach(([sel, x]) => {
      gsap.fromTo(ref.current.querySelectorAll(sel), { xPercent: -x / 2 }, { xPercent: x / 2, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }, { scope: ref });
  return (
    <div ref={ref} className={`${s.pano} ${className}`} data-moment={m} aria-hidden="true">
      <svg viewBox="0 0 1400 600" preserveAspectRatio="xMidYMax slice">
        <rect width="1400" height="600" fill={c.ciel} />
        {m === 'nuit' ? [[140, 80], [320, 150], [520, 60], [760, 120], [900, 50], [1220, 140], [1320, 70], [640, 190]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.5" fill="#f1f5ea" />) : null}
        <circle cx={c.ax} cy={c.ay} r={m === 'nuit' ? 34 : 56} fill={c.astre} />
        {m === 'nuit' ? <circle cx={c.ax + 16} cy={c.ay - 8} r="30" fill={c.ciel} /> : null}
        {/* Plan 1 : collines au loin */}
        <g className="p1"><path d="M-200 380Q100 300 380 360T900 330T1600 370V600H-200z" fill={m === 'nuit' ? '#151c17' : '#a9c98a'} /></g>
        {/* Plan 2 : immeubles du front de mer */}
        <g className="p2" fill={m === 'nuit' ? '#1f2a22' : '#17351f'}>
          <path d="M-100 420h1700v180H-100z" />
          {[[-60, 120, 90], [60, 70, 150], [150, 110, 110], [290, 80, 190], [400, 130, 120], [560, 90, 210], [680, 120, 140], [830, 70, 240], [930, 140, 120], [1100, 90, 170], [1220, 120, 110], [1360, 100, 150]].map(([x, w, h]) => <rect key={x} x={x} y={420 - h} width={w} height={h} />)}
        </g>
        <g className="p2" fill={m === 'nuit' ? '#8cc53a' : '#f1f5ea'} opacity={m === 'nuit' ? 0.8 : 0.35}>
          {Array.from({ length: 40 }, (_, i) => <rect key={i} x={-40 + ((i * 97) % 1460)} y={300 + ((i * 53) % 100)} width="10" height="12" />)}
        </g>
        {/* Plan 3 : la mer */}
        <g className="p3">
          <path d="M-200 470h1800v130H-200z" fill={m === 'nuit' ? '#0f2416' : '#17351f'} />
          {[490, 520, 552].map((y, i) => <path key={y} d={`M${-150 + i * 60} ${y}h220M${300 + i * 40} ${y}h160M${760 - i * 30} ${y}h240M${1180 + i * 20} ${y}h200`} stroke="#8cc53a" strokeWidth="4" strokeLinecap="round" opacity=".6" />)}
        </g>
        {/* Plan 4 : promenade et palmiers */}
        <g className="p4">
          <path d="M-300 560h2000v40H-300z" fill="#0c110e" />
          {[60, 420, 820, 1230].map((x) => (
            <g key={x} fill="#0c110e">
              <path d={`M${x} 562q8-90 -6-170h10q18 80 6 170z`} />
              <path d={`M${x + 2} 394q-60-6-92 34 40-20 92-24zM${x + 2} 394q60-8 96 30-44-18-96-20zM${x + 2} 394q-30-40-80-44 50 22 80 44zM${x + 2} 394q34-42 82-40-48 18-82 40z`} />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
