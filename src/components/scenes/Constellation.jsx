import { useState } from 'react';
import { Link } from 'react-router';
import { POLES, SERVICES } from '../../data/services';
import s from './Constellation.module.css';

const CX = 300;
const CY = 300;
const D_PATH = 'M164 89H203C230 101 246 128 246 158C246 200 215 231 176 231H123.5V130H191.5C200 136 205.5 146 205.5 157C205.5 174 192 187.5 175 187.5H164V152H148V203.5H176C201 203.5 220 183 220 158C220 139 210 122 194 115H164Z';
const TEINTE = { infogerance: '#8cc53a', developpement: '#fff', securite: '#8cc53a', materiel: '#fff' };

// 16 pastilles sur deux rayons alternés, regroupées par pôle autour du cercle.
const POINTS = SERVICES.map((sv, i) => {
  const a = -Math.PI / 2 + (i / SERVICES.length) * Math.PI * 2 + 0.12;
  const r = i % 2 ? 236 : 196;
  return { ...sv, i, x: CX + Math.cos(a) * r, y: CY + Math.sin(a) * r };
});

/** Ouverture de Services : 16 pastilles reliées au symbole iD ; impulsions du centre vers les pastilles. */
export default function Constellation({ compact = false, className = '' }) {
  const [hover, setHover] = useState(null);
  return (
    <div className={`${s.wrap} ${compact ? s.compact : ''} ${className}`}>
    <svg className={s.c} viewBox="0 0 600 600" role="group" aria-label="Les 16 services">
      <g aria-hidden="true">
        {POINTS.map((p) => (
          <g key={p.slug} className={hover === p.i ? s.lit : ''}>
            <line className={s.line} x1={CX} y1={CY} x2={p.x} y2={p.y} />
            <line className={s.pulse} x1={CX} y1={CY} x2={p.x} y2={p.y} pathLength="100" style={{ '--d': `${(p.i * 0.61) % 3.2}s` }} />
          </g>
        ))}
        <circle cx={CX} cy={CY} r="58" fill="#0c110e" stroke="#2a352c" strokeWidth="2" />
        <g transform={`translate(${CX - 31} ${CY - 36}) scale(.5) translate(-123 -88)`} fill="#8cc53a">
          <ellipse cx="136" cy="102" rx="12.5" ry="13" /><path d={D_PATH} />
        </g>
      </g>
      {POINTS.map((p) => (
        <Link
          key={p.slug}
          to={`/services/${p.slug}`}
          className={s.dot}
          aria-label={p.nom}
          onPointerEnter={() => setHover(p.i)}
          onPointerLeave={() => setHover(null)}
          onFocus={() => setHover(p.i)}
          onBlur={() => setHover(null)}
        >
          <circle cx={p.x} cy={p.y} r="22" fill="transparent" />
          <circle className={s.pt} cx={p.x} cy={p.y} r="9" fill={TEINTE[p.pole]} />
        </Link>
      ))}
    </svg>
    <p className={s.cap} aria-hidden="true">{hover != null ? SERVICES[hover].nom : `${SERVICES.length} services, ${POLES.length} pôles`}</p>
    </div>
  );
}
