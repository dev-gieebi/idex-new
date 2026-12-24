import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

/** Appelle cb(dtSecondes) à chaque image (ticker GSAP, synchronisé avec Lenis). */
export function useTicker(cb, active = true) {
  const fn = useRef(cb);
  fn.current = cb;
  useEffect(() => {
    if (!active) return undefined;
    const t = (time, deltaMs) => fn.current(Math.min(0.05, deltaMs / 1000));
    gsap.ticker.add(t);
    return () => gsap.ticker.remove(t);
  }, [active]);
}

/** Vitesse de défilement lissée (annexe : vel += (|dy| - vel) × 0,1). */
const scrollState = { ly: 0, vel: 0, frame: -1 };
export function scrollVelocity() {
  const f = gsap.ticker.frame;
  if (scrollState.frame !== f) {
    scrollState.frame = f;
    const y = window.scrollY;
    scrollState.vel += (Math.abs(y - scrollState.ly) - scrollState.vel) * 0.1;
    scrollState.ly = y;
  }
  return scrollState.vel;
}
