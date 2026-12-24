import { useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { useScene } from './useScene';
import s from './scenes.module.css';

// Lignes de code : [retrait, largeur, couleur]
const LINES = [[0, 120, '#8cc53a'], [16, 150, '#fff'], [32, 90, '#a9b3aa'], [32, 130, '#fff'], [16, 60, '#8cc53a'], [16, 140, '#fff'], [32, 110, '#a9b3aa'], [32, 76, '#fff'], [16, 96, '#8cc53a'], [0, 40, '#8cc53a']];

/** Développement : à gauche des lignes de code s'écrivent, à droite la page se construit bloc par bloc. */
export default function CodeScene({ className = '' }) {
  const ref = useRef(null);
  useScene(ref, (q) => {
    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.6 });
    tl.set(q('.ln'), { scaleX: 0 }).set(q('.blk'), { opacity: 0, y: 14 })
      .to(q('.ln'), { scaleX: 1, duration: 0.32, ease: 'power1.out', stagger: 0.22 }, 0.2)
      .to(q('.blk'), { opacity: 1, y: 0, duration: 0.5, ease: 'idex', stagger: 0.38 }, 0.5)
      .to(q('.caret'), { opacity: 0, duration: 0.2, repeat: 5, yoyo: true }, '>-0.4');
    return tl;
  });
  return (
    <svg ref={ref} className={`${s.scene} ${className}`} viewBox="0 0 480 520" aria-hidden="true" focusable="false">
      {/* Éditeur */}
      <rect x="10" y="70" width="230" height="330" rx="16" fill="#0c110e" />
      {[30, 46, 62].map((x) => <circle key={x} cx={x} cy="94" r="5" fill="#2a352c" />)}
      {LINES.map(([dx, w, c], i) => (
        <rect key={i} className="ln" x={30 + dx} y={124 + i * 25} width={w * 0.85} height="9" rx="4.5" fill={c} style={{ transformOrigin: `${30 + dx}px 0px` }} />
      ))}
      <rect className="caret" x="70" y="370" width="3" height="16" fill="#8cc53a" />
      {/* Page construite */}
      <rect x="252" y="40" width="218" height="400" rx="16" fill="#f1f5ea" stroke="#0c110e" strokeWidth="2.5" />
      <path d="M252 76h218" stroke="#0c110e" strokeWidth="2.5" />
      <g className="blk"><rect x="268" y="90" width="44" height="12" rx="6" fill="#8cc53a" /><rect x="380" y="92" width="74" height="8" rx="4" fill="#566058" /></g>
      <g className="blk"><rect x="268" y="118" width="186" height="96" rx="10" fill="#17351f" /><rect x="282" y="140" width="110" height="12" rx="6" fill="#fff" /><rect x="282" y="160" width="80" height="12" rx="6" fill="#fff" /><rect x="282" y="186" width="56" height="16" rx="8" fill="#8cc53a" /></g>
      <g className="blk"><rect x="268" y="228" width="56" height="70" rx="8" fill="#fff" stroke="#c9d3c0" strokeWidth="2" /><rect x="333" y="228" width="56" height="70" rx="8" fill="#fff" stroke="#c9d3c0" strokeWidth="2" /><rect x="398" y="228" width="56" height="70" rx="8" fill="#fff" stroke="#c9d3c0" strokeWidth="2" /></g>
      <g className="blk"><rect x="268" y="312" width="186" height="10" rx="5" fill="#a9b3aa" /><rect x="268" y="332" width="140" height="10" rx="5" fill="#a9b3aa" /></g>
      <g className="blk"><rect x="252" y="396" width="218" height="44" rx="0" fill="#0c110e" /><rect x="268" y="413" width="60" height="10" rx="5" fill="#8cc53a" /></g>
      <path d="M240 236h12" stroke="#8cc53a" strokeWidth="3" strokeDasharray="3 4" />
    </svg>
  );
}
