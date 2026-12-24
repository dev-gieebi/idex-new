import { useEffect } from 'react';
import { prefersReducedMotion } from '../../hooks/useReducedMotion';

/** Effet magnétique de l'annexe : translate(x × 0,18 ; y × 0,28), lissé par la transition CSS du bouton. */
export function useMagnetic(ref, enabled = true) {
  useEffect(() => {
    const b = ref.current;
    if (!enabled || !b || prefersReducedMotion() || !window.matchMedia('(hover: hover)').matches) return undefined;
    const move = (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
    };
    const leave = () => { b.style.transform = ''; };
    b.addEventListener('pointermove', move);
    b.addEventListener('pointerleave', leave);
    return () => { b.removeEventListener('pointermove', move); b.removeEventListener('pointerleave', leave); };
  }, [ref, enabled]);
}

export default function Magnetic({ children }) {
  return children;
}
