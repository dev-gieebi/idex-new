import { useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { useScene } from './useScene';
import s from './scenes.module.css';

const ROWS = 7;

/** Infogérance : une baie de serveurs ; un voyant passe à l'orange, un point vert le rejoint, il redevient vert. */
export default function RackScene({ className = '' }) {
  const ref = useRef(null);
  useScene(ref, (q) => {
    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.2 });
    tl.set(q('.alert'), { opacity: 0 })
      .set(q('.agent'), { x: 0, y: 0, opacity: 0 })
      .to(q('.alert'), { opacity: 1, duration: 0.25, repeat: 3, yoyo: true, ease: 'none' }, 0.6)
      .to(q('.alert'), { opacity: 1, duration: 0.1 })
      .to(q('.agent'), { opacity: 1, duration: 0.3 })
      .to(q('.agent'), { keyframes: [{ x: 0, y: -132, duration: 0.7 }, { x: 196, y: -132, duration: 0.9 }], ease: 'power1.inOut' })
      .set(q('.ring'), { opacity: 1, scale: 1 })
      .to(q('.ring'), { scale: 1.8, opacity: 0, duration: 0.6, transformOrigin: '50% 50%' })
      .to(q('.alert'), { opacity: 0, duration: 0.3 }, '<')
      .to(q('.agent'), { opacity: 0, duration: 0.3 }, '<0.2')
      .set(q('.ring'), { scale: 1, opacity: 0 });
    return tl;
  });
  return (
    <svg ref={ref} className={`${s.scene} ${className}`} viewBox="0 0 480 520" aria-hidden="true" focusable="false">
      <rect x="120" y="40" width="240" height="440" rx="18" fill="#1f2a22" />
      <rect x="132" y="52" width="216" height="416" rx="10" fill="#0c110e" />
      {Array.from({ length: ROWS }, (_, i) => {
        const y = 66 + i * 56;
        return (
          <g key={i}>
            <rect x="142" y={y} width="196" height="44" rx="7" fill="#151c17" stroke="#2a352c" strokeWidth="2" />
            {Array.from({ length: 6 }, (_, k) => <rect key={k} x={156 + k * 12} y={y + 12} width="6" height="20" rx="2" fill="#2a352c" />)}
            {[0, 1, 2].map((k) => (
              <circle key={k} className={s.blink} style={{ '--b': `${(i * 3 + k) * 0.37 % 2.4}s` }} cx={278 + k * 18} cy={y + 22} r="5" fill="#8cc53a" />
            ))}
          </g>
        );
      })}
      {/* Voyant en alerte : rangée 5, dernier voyant */}
      <circle className="alert" cx="314" cy={66 + 4 * 56 + 22} r="6" fill="#e8a33d" opacity="0" />
      <circle className="ring" cx="314" cy={66 + 4 * 56 + 22} r="9" fill="none" stroke="#8cc53a" strokeWidth="2.5" opacity="0" />
      {/* Câble et point vert (l'infogérant) */}
      <path d="M118 444H70V312h48" fill="none" stroke="#2a352c" strokeWidth="3" strokeDasharray="6 8" />
      <circle className="agent" cx="118" cy="444" r="9" fill="#8cc53a" opacity="0" />
      <rect x="150" y="488" width="40" height="12" rx="3" fill="#1f2a22" />
      <rect x="290" y="488" width="40" height="12" rx="3" fill="#1f2a22" />
    </svg>
  );
}
