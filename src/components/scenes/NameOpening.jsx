import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { prefersReducedMotion } from '../../hooks/useReducedMotion';
import s from './NameOpening.module.css';

// « IDEX » = ID(ée) EX(ceptionnelle). Les lettres clés sont en majuscules.
const LIGNES = [['I', 'D', 'ée'], ['E', 'X', 'ceptionnelle']];

/**
 * À propos : « IDEX » occupe toute la largeur ; au défilement, les lettres s'écartent
 * et les lettres manquantes s'insèrent. L'état final (sans animation) est le nom complet.
 */
export default function NameOpening({ phrase }) {
  const sec = useRef(null);
  const name = useRef(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return undefined;
    const keys = gsap.utils.toArray(`.${s.k}`, name.current);
    const rest = gsap.utils.toArray(`.${s.r}`, name.current);
    let geo = [];
    // Mesure : position finale de chaque lettre clé, et place qu'elle occupe dans « IDEX » plein largeur.
    const measure = () => {
      gsap.set(keys, { clearProps: 'transform' });
      const secTop = sec.current.getBoundingClientRect().top;
      const box = name.current.getBoundingClientRect();
      const rects = keys.map((k) => k.getBoundingClientRect());
      const total = rects.reduce((a, r) => a + r.width, 0);
      const sc = (box.width * 0.98) / total;
      const rowTop = (window.innerHeight - rects[0].height * sc) / 2;
      let x = box.left + box.width * 0.01;
      geo = rects.map((r) => {
        const g = { x: x - r.left, y: rowTop - (r.top - secTop), s: sc };
        x += r.width * sc;
        return g;
      });
    };
    measure();
    const tl = gsap.timeline({
      scrollTrigger: { trigger: sec.current, start: 'top top', end: '+=150%', pin: true, scrub: 0.6, invalidateOnRefresh: true, onRefreshInit: measure },
    });
    tl.fromTo(keys, { x: (i) => geo[i].x, y: (i) => geo[i].y, scale: (i) => geo[i].s, transformOrigin: '0 0' }, { x: 0, y: 0, scale: 1, ease: 'power2.inOut', duration: 1 }, 0)
      // Les lettres manquantes s'insèrent une fois les lettres clés presque en place.
      .fromTo(rest, { opacity: 0, clipPath: 'inset(0 100% 0 0)' }, { opacity: 1, clipPath: 'inset(0 0% 0 0)', ease: 'power2.out', duration: 0.35, stagger: 0.1 }, 0.85)
      .fromTo(`.${s.phrase}`, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.3 }, 1.05);
    return undefined;
  }, { scope: sec });

  return (
    <section ref={sec} className={s.sec}>
      <h1 ref={name} className={s.name} aria-label="IDEX, Idée Exceptionnelle">
        {LIGNES.map((l, i) => (
          <span key={i} className={s.line} aria-hidden="true">
            <span className={s.k}>{l[0]}</span><span className={s.k}>{l[1]}</span><span className={s.r}>{l[2]}</span>
          </span>
        ))}
      </h1>
      <p className={`lead ${s.phrase}`}>{phrase}</p>
    </section>
  );
}
