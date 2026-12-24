import { useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { useScene } from './useScene';
import s from './scenes.module.css';

/** Matériel et communication : un kakemono se déroule, une carte de visite et un tee-shirt sortent de l'impression. */
export default function PrintScene({ className = '' }) {
  const ref = useRef(null);
  useScene(ref, (q) => {
    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.8 });
    tl.set(q('.roll'), { scaleY: 0, svgOrigin: '120 440' })
      .set(q('.card'), { y: -70, opacity: 0 }).set(q('.shirt'), { y: -90, opacity: 0 })
      .to(q('.roll'), { scaleY: 1, duration: 1.4, ease: 'idex', svgOrigin: '120 440' }, 0.2)
      .to(q('.feed'), { x: 14, duration: 0.15, repeat: 5, yoyo: true, ease: 'none' }, 0.6)
      .to(q('.card'), { y: 0, opacity: 1, duration: 0.8, ease: 'idex' }, 0.9)
      .to(q('.shirt'), { y: 0, opacity: 1, duration: 0.9, ease: 'idex' }, 1.5);
    return tl;
  });
  return (
    <svg ref={ref} className={`${s.scene} ${className}`} viewBox="0 0 480 520" aria-hidden="true" focusable="false">
      {/* Kakemono */}
      <rect x="70" y="440" width="100" height="22" rx="6" fill="#0c110e" />
      <path d="M120 440V60" stroke="#17351f" strokeWidth="4" />
      <g className="roll">
        <rect x="78" y="70" width="84" height="370" fill="#fff" />
        <rect x="90" y="92" width="34" height="40" rx="4" fill="#8cc53a" />
        <rect x="90" y="150" width="60" height="12" rx="6" fill="#0c110e" />
        <rect x="90" y="172" width="48" height="12" rx="6" fill="#0c110e" />
        <rect x="90" y="360" width="60" height="44" rx="6" fill="#17351f" />
      </g>
      <rect x="74" y="60" width="92" height="12" rx="4" fill="#0c110e" />
      {/* Imprimante */}
      <rect x="230" y="120" width="220" height="110" rx="14" fill="#17351f" />
      <rect x="250" y="96" width="180" height="30" rx="6" fill="#0c110e" />
      <rect className="feed" x="262" y="146" width="20" height="8" rx="4" fill="#8cc53a" />
      <rect x="250" y="208" width="180" height="10" rx="5" fill="#0c110e" />
      {/* Carte de visite */}
      <g className="card">
        <rect x="262" y="240" width="120" height="70" rx="8" fill="#fff" />
        <rect x="276" y="254" width="18" height="20" rx="3" fill="#8cc53a" />
        <rect x="276" y="284" width="70" height="7" rx="3.5" fill="#0c110e" />
        <rect x="276" y="296" width="50" height="6" rx="3" fill="#566058" />
      </g>
      {/* Tee-shirt */}
      <g className="shirt">
        <path d="M286 336l30-14h48l30 14 26 30-28 20-12-12v94h-80v-94l-12 12-28-20z" fill="#0c110e" />
        <path d="M322 322q18 18 36 0" fill="none" stroke="#8cc53a" strokeWidth="4" />
        <rect x="324" y="372" width="34" height="38" rx="4" fill="#8cc53a" />
      </g>
    </svg>
  );
}
