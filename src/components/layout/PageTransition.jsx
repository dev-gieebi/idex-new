import { forwardRef, useImperativeHandle, useRef } from 'react';
import { gsap } from '../../lib/gsap';
import s from './PageTransition.module.css';

const D_PATH = 'M164 89H203C230 101 246 128 246 158C246 200 215 231 176 231H123.5V130H191.5C200 136 205.5 146 205.5 157C205.5 174 192 187.5 175 187.5H164V152H148V203.5H176C201 203.5 220 183 220 158C220 139 210 122 194 115H164Z';

/**
 * Rideau de changement de page : deux couches (vert profond puis vert vif) traversent l'écran
 * de bas en haut. Sur la couche verte, le symbole iD se trace et le nom de la page d'arrivée monte.
 * cover() couvre l'écran (≈ 0,55 s) ; la page change ; reveal() le découvre (≈ 0,6 s).
 */
const PageTransition = forwardRef(function PageTransition(_, ref) {
  const root = useRef(null);
  const tl = useRef(null);
  const labelEl = useRef(null);

  // Le nom de la page est écrit directement : il doit exister avant de construire l'animation.
  const writeLabel = (text) => {
    const p = labelEl.current;
    p.textContent = '';
    text.split(' ').forEach((w, i, all) => {
      const mask = document.createElement('span');
      mask.className = s.mask;
      const word = document.createElement('span');
      word.className = s.word;
      word.textContent = w;
      mask.appendChild(word);
      if (i < all.length - 1) mask.append(' ');
      p.appendChild(mask);
    });
  };

  useImperativeHandle(ref, () => ({
    cover(nextLabel) {
      writeLabel(nextLabel);
      tl.current?.kill();
      const q = gsap.utils.selector(root);
      return new Promise((resolve) => {
        tl.current = gsap.timeline({ onComplete: resolve })
          .set(root.current, { visibility: 'visible', pointerEvents: 'auto' })
          .fromTo(q(`.${s.deep}`), { y: 0, yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: 'idexIO' }, 0)
          .fromTo(q(`.${s.lime}`), { y: 0, yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: 'idexIO' }, 0.07)
          .fromTo(q(`.${s.stroke}`), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.inOut' }, 0.22)
          .fromTo(q(`.${s.fill}`), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.5)
          .fromTo(q(`.${s.word}`), { yPercent: 110 }, { yPercent: 0, duration: 0.5, ease: 'idex', stagger: 0.05 }, 0.3)
          .fromTo(q(`.${s.bar}`), { scaleX: 0 }, { scaleX: 0.7, duration: 0.5, ease: 'power2.out' }, 0.25);
      });
    },
    reveal() {
      const q = gsap.utils.selector(root);
      tl.current?.kill();
      return new Promise((resolve) => {
        tl.current = gsap.timeline({
          onComplete: () => { gsap.set(root.current, { visibility: 'hidden', pointerEvents: 'none' }); resolve(); },
        })
          .to(q(`.${s.bar}`), { scaleX: 1, duration: 0.15, ease: 'power1.out' }, 0)
          .to(q(`.${s.word}`), { yPercent: -110, duration: 0.35, ease: 'power2.in', stagger: 0.03 }, 0.05)
          .to(q(`.${s.mark}`), { yPercent: -40, opacity: 0, duration: 0.35, ease: 'power2.in' }, 0.05)
          .to(q(`.${s.lime}`), { yPercent: -100, duration: 0.55, ease: 'idexIO' }, 0.12)
          .to(q(`.${s.deep}`), { yPercent: -100, duration: 0.55, ease: 'idexIO' }, 0.2)
          .set(q(`.${s.mark}`), { yPercent: 0, opacity: 1 });
      });
    },
    cancel() {
      tl.current?.kill();
      gsap.set(root.current, { visibility: 'hidden', pointerEvents: 'none' });
    },
  }), []);

  return (
    <div ref={root} className={s.wipe} aria-hidden="true">
      <div className={s.deep} />
      <div className={s.lime}>
        <div className={s.center}>
          <svg className={s.mark} viewBox="123 88 124 144" focusable="false">
            <g className={s.fill}>
              <ellipse cx="136" cy="102" rx="12.5" ry="13" />
              <path d={D_PATH} />
            </g>
            <g className={s.stroke}>
              <ellipse cx="136" cy="102" rx="12.5" ry="13" pathLength="1" />
              <path d={D_PATH} pathLength="1" />
            </g>
          </svg>
          <p ref={labelEl} className={s.label} />
          <span className={s.track}><span className={s.bar} /></span>
        </div>
      </div>
    </div>
  );
});

export default PageTransition;
