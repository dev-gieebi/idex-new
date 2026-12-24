import { useRef } from 'react';
import { useTicker } from '../../hooks/useTicker';
import { useInView } from '../../hooks/useInView';
import s from './ProgressLine.module.css';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Méthode en étapes, avec ligne qui se remplit au défilement (annexe : seuil 62 % de l'écran). */
export default function ProgressLine({ steps }) {
  const ul = useRef(null);
  const inView = useInView(ul, { rootMargin: '200px' });
  useTicker(() => {
    const el = ul.current;
    if (!el) return;
    const h = window.innerHeight;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--y', clamp((h * 0.62 - r.top) / (r.height - 90)));
    for (const li of el.children) li.classList.toggle(s.hit, li.getBoundingClientRect().top < h * 0.62);
  }, inView);
  return (
    <ol ref={ul} className={s.st}>
      {steps.map((st) => <li key={st.titre}><h3>{st.titre}</h3><p>{st.texte}</p></li>)}
    </ol>
  );
}
