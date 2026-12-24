import { gsap, ScrollTrigger } from './gsap';

let lenis = null;
let tick = null;
let stopped = false;

/** Lenis sur ordinateur seulement (pointeur fin, ≥ 1024 px), jamais en mouvement réduit. */
export function startSmoothScroll() {
  stopped = false;
  if (lenis) return lenis;
  const desktop = window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!desktop || reduced) return null;
  import('lenis').then(({ default: Lenis }) => {
    if (lenis || stopped) return;
    const y = window.scrollY; // Lenis arrive après coup : il reprend la position actuelle (ancre, retour arrière).
    lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
    if (y) lenis.scrollTo(y, { immediate: true, force: true });
    lenis.on('scroll', ScrollTrigger.update);
    tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  });
  return null;
}

export function stopSmoothScroll() {
  stopped = true;
  if (!lenis) return;
  gsap.ticker.remove(tick);
  lenis.destroy();
  lenis = null;
}

export const getLenis = () => lenis;

export function scrollToTop(smooth = false) {
  if (lenis) lenis.scrollTo(0, { immediate: !smooth, force: true });
  else window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
}

export function lockScroll(locked) {
  if (lenis) (locked ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}
