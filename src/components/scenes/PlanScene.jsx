import { useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { useScene } from './useScene';
import s from './scenes.module.css';

/** Sécurité : plan de bureaux vu de dessus ; les caméras balaient, un badge approche et la porte s'ouvre. */
export default function PlanScene({ className = '' }) {
  const ref = useRef(null);
  useScene(ref, (q) => {
    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1, data: { final: 'open' } });
    tl.set(q('.badge'), { x: 0, y: 0, opacity: 1 }).set(q('.door'), { rotation: 0, svgOrigin: '300 380' }).set(q('.reader'), { opacity: 0 })
      .to(q('.badge'), { y: -96, duration: 1.4, ease: 'power2.inOut' }, 0.3)
      .to(q('.reader'), { opacity: 1, duration: 0.2 })
      .to(q('.door'), { rotation: -82, duration: 0.8, ease: 'idex', svgOrigin: '300 380' })
      .addLabel('open')
      .to(q('.badge'), { y: -170, duration: 1, ease: 'power1.inOut' }, '<0.3')
      .to(q('.badge'), { opacity: 0, duration: 0.3 })
      .to(q('.door'), { rotation: 0, duration: 0.7, ease: 'power2.inOut', svgOrigin: '300 380' }, '+=0.5')
      .to(q('.reader'), { opacity: 0, duration: 0.2 }, '<');
    const sweep = gsap.timeline({ paused: true, repeat: -1, yoyo: true, data: { final: 0 } });
    sweep.fromTo(q('.cone1'), { rotation: -28 }, { rotation: 28, duration: 2.6, ease: 'sine.inOut', svgOrigin: '60 60' }, 0)
      .fromTo(q('.cone2'), { rotation: 22 }, { rotation: -26, duration: 3.1, ease: 'sine.inOut', svgOrigin: '420 60' }, 0);
    return [tl, sweep];
  });
  return (
    <svg ref={ref} className={`${s.scene} ${className}`} viewBox="0 0 480 520" aria-hidden="true" focusable="false">
      <rect x="30" y="30" width="420" height="420" rx="10" fill="#1f4527" />
      {/* Cônes de caméra (sous les murs) */}
      <path className="cone1" d="M60 60L230 150 170 236z" fill="#8cc53a" opacity=".22" />
      <path className="cone2" d="M420 60L268 170 330 240z" fill="#8cc53a" opacity=".22" />
      {/* Murs */}
      <path d="M30 30h420v420H30zM240 30v170M30 200h130M200 200h250M240 260v190M30 380h200" fill="none" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
      <path d="M240 380h60" stroke="#17351f" strokeWidth="8" />
      {/* Porte (charnière en 300,380) */}
      <rect className="door" x="240" y="376" width="60" height="8" rx="2" fill="#8cc53a" />
      <rect x="312" y="392" width="16" height="22" rx="3" fill="#0c110e" />
      <circle className="reader" cx="320" cy="400" r="4" fill="#8cc53a" opacity="0" />
      {/* Caméras */}
      <circle cx="60" cy="60" r="12" fill="#0c110e" stroke="#8cc53a" strokeWidth="3" />
      <circle cx="420" cy="60" r="12" fill="#0c110e" stroke="#8cc53a" strokeWidth="3" />
      {/* Mobilier */}
      <rect x="70" y="250" width="110" height="50" rx="6" fill="#17351f" />
      <rect x="300" y="250" width="110" height="80" rx="6" fill="#17351f" />
      <rect x="290" y="90" width="120" height="60" rx="6" fill="#17351f" />
      {/* Badge */}
      <g className="badge">
        <rect x="256" y="470" width="30" height="40" rx="5" fill="#fff" />
        <rect x="263" y="480" width="16" height="12" rx="2" fill="#8cc53a" />
        <rect x="263" y="497" width="16" height="4" rx="2" fill="#17351f" />
      </g>
    </svg>
  );
}
