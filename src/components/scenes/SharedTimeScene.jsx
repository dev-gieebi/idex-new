import { useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { useScene } from './useScene';
import s from './scenes.module.css';

const JOURS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
const BAT = [90, 240, 390]; // centres des trois immeubles
// Semaine d'exemple : immeuble visité chaque jour ; jeudi, le doublon remplace l'infogérant.
const PLAN = [0, 1, 0, 2, 1];
const ABSENT = 3;

const Person = ({ className, fill, head = '#fff' }) => (
  <g className={className}>
    <rect x="-13" y="-34" width="26" height="34" rx="11" fill={fill} />
    <circle cx="0" cy="-46" r="10" fill={head} />
  </g>
);

/** À propos : l'infogérant se déplace entre trois immeubles ; le doublon prend sa place quand il s'absente. */
export default function SharedTimeScene({ className = '' }) {
  const ref = useRef(null);
  useScene(ref, (q) => {
    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.6, data: { final: 'fin' } });
    const y = 300;
    tl.set(q('.agent'), { x: BAT[PLAN[0]], y, opacity: 1 }).set(q('.double'), { x: 470, y, opacity: 0 }).set(q('.day'), { opacity: 0.3 }).set(q('.hl'), { x: 0 });
    PLAN.forEach((b, d) => {
      const at = d * 1.4;
      tl.to(q('.hl'), { x: d * 88, duration: 0.5, ease: 'idex' }, at)
        .to(q(`.day${d}`), { opacity: 1, duration: 0.3 }, at);
      if (d > 0) tl.to(q(`.day${d - 1}`), { opacity: 0.3, duration: 0.3 }, at);
      if (d === ABSENT) {
        tl.to(q('.agent'), { opacity: 0, x: -30, duration: 0.6, ease: 'power2.in' }, at)
          .to(q('.double'), { opacity: 1, duration: 0.2 }, at)
          .to(q('.double'), { x: BAT[b], duration: 0.9, ease: 'idex' }, at + 0.1);
      } else if (d === ABSENT + 1) {
        tl.to(q('.double'), { x: 470, opacity: 0, duration: 0.7, ease: 'power2.in' }, at)
          .to(q('.agent'), { opacity: 1, duration: 0.2 }, at)
          .to(q('.agent'), { x: BAT[b], duration: 0.9, ease: 'idex' }, at + 0.1);
      } else {
        tl.to(q('.agent'), { x: BAT[b], duration: 0.9, ease: 'idex' }, at);
      }
    });
    tl.addLabel('fin', '+=0.4');
    return tl;
  });
  return (
    <svg ref={ref} className={`${s.scene} ${className}`} viewBox="0 0 480 360" aria-hidden="true" focusable="false">
      <rect className="hl" x="22" y="18" width="80" height="36" rx="18" fill="#8cc53a" />
      {JOURS.map((j, i) => (
        <text key={j} className={`day day${i}`} x={62 + i * 88} y="42" textAnchor="middle" fontSize="17" fontWeight="650" fill="#0c110e">{j}</text>
      ))}
      <path d="M0 300h480v60H0z" fill="#d5dccd" />
      {/* Immeubles */}
      <path d="M40 300V130h100v170z" fill="#17351f" />
      <path d="M195 300V96h90v204z" fill="#0c110e" />
      <path d="M340 300V150h100v150z" fill="#17351f" />
      {[[56, 146, 3, 5], [210, 112, 3, 6], [356, 166, 3, 4]].map(([x0, y0, c, r]) => Array.from({ length: c * r }, (_, i) => (
        <rect key={`${x0}-${i}`} x={x0 + (i % c) * 26} y={y0 + Math.floor(i / c) * 28} width="16" height="16" rx="2" fill="#8cc53a" opacity=".55" />
      )))}
      <Person className="double" fill="#fff" head="#a9b3aa" />
      <Person className="agent" fill="#8cc53a" head="#fff" />
    </svg>
  );
}
