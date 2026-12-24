import { useRef } from 'react';
import { useTicker } from '../../hooks/useTicker';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Phrase révélée mot à mot au défilement (annexe : #say). */
export default function ScrollWords({ text, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { rootMargin: '100px' });
  const calm = useReducedMotion();
  const words = text.split(' ');
  useTicker(() => {
    const el = ref.current;
    if (!el) return;
    const h = window.innerHeight;
    const s = el.getBoundingClientRect();
    const q = clamp((h * 0.88 - s.top) / (s.height + h * 0.32));
    [...el.children].forEach((w, i) => w.style.setProperty('--o', clamp(q * (words.length + 3) - i, 0, 3) / 3));
  }, inView && !calm);
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => <span key={i}>{w}{i < words.length - 1 ? ' ' : ''}</span>)}
    </p>
  );
}
