import { useRef } from 'react';
import { CARTE_W, CARTE_H, PAYS, LIBREVILLE, POINTS } from '../../data/carte';
import { useAppear } from '../../hooks/useInView';
import s from './AfricaMap.module.css';

const GABON = '266';

/** Carte en points de l'Afrique de l'Ouest et centrale ; les 4 pays d'AGPS s'allument, reliés à Libreville. */
export default function AfricaMap({ className = '' }) {
  const ref = useRef(null);
  useAppear(ref);
  const [lx, ly] = LIBREVILLE;
  const arcs = Object.entries(PAYS).filter(([id]) => id !== GABON).map(([id, p], i) => {
    const [x, y] = p.centre;
    const mx = (lx + x) / 2;
    const my = Math.min(ly, y) - Math.abs(x - lx) * 0.35 - 30;
    return { id, d: `M${lx} ${ly}Q${mx} ${my} ${x} ${y}`, i, x, y };
  });
  return (
    <svg ref={ref} data-r="" className={`${s.map} ${className}`} viewBox={`0 0 ${CARTE_W} ${CARTE_H}`} aria-hidden="true" focusable="false">
      <g className={s.base}>
        {POINTS.map(([x, y, c], i) => (c ? null : <circle key={i} cx={x} cy={y} r="2.6" />))}
      </g>
      {Object.keys(PAYS).map((id, k) => (
        <g key={id} className={s.lit} style={{ '--k': k }}>
          {POINTS.map(([x, y, c], i) => (String(c) === id ? <circle key={i} cx={x} cy={y} r="3.4" /> : null))}
        </g>
      ))}
      {arcs.map((a) => (
        <g key={a.id}>
          <path className={s.arc} d={a.d} pathLength="1" style={{ '--k': a.i }} />
          <circle className={s.end} cx={a.x} cy={a.y} r="7" style={{ '--k': a.i }} />
        </g>
      ))}
      <circle cx={lx} cy={ly} r="9" className={s.lbv} />
      <circle cx={lx} cy={ly} r="9" className={s.ping} />
      <text x={lx - 16} y={ly + 34} className={s.name} textAnchor="end">Libreville</text>
    </svg>
  );
}
