import { useRef } from 'react';
import { Symbol } from '../brand/Logo';
import { useTicker, scrollVelocity } from '../../hooks/useTicker';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import s from './Marquee.module.css';

/** Bande défilante verte de l'annexe : 70 px/s, accélérée par la vitesse de défilement. */
export default function Marquee({ items }) {
  const box = useRef(null);
  const track = useRef(null);
  const st = useRef({ x: 0, w: 0 });
  const inView = useInView(box, { rootMargin: '100px' });
  const calm = useReducedMotion();
  useTicker((dt) => {
    const t = track.current;
    if (!t) return;
    const v = scrollVelocity();
    st.current.w = st.current.w || t.offsetWidth / 2;
    st.current.x = (st.current.x + dt * (70 + v * 22)) % st.current.w;
    t.style.transform = `translateX(${-st.current.x}px)`;
  }, inView && !calm);
  const list = (k) => items.map((t) => (
    <span key={k + t}>{t}<Symbol /></span>
  ));
  return (
    <div ref={box} className={s.mq} aria-hidden="true">
      <div ref={track} onLoad={() => { st.current.w = 0; }}>{list('a')}{list('b')}</div>
    </div>
  );
}
