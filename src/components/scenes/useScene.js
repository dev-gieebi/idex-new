import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';
import { prefersReducedMotion } from '../../hooks/useReducedMotion';

/**
 * build(q) renvoie une timeline (ou une liste) en pause.
 * - Joue seulement quand la scène est visible.
 * - En mouvement réduit, montre l'état final : le label `tl.data.final` s'il existe, sinon la fin.
 */
export function useScene(ref, build, deps = []) {
  useGSAP(() => {
    const q = gsap.utils.selector(ref);
    const out = build(q);
    const list = (Array.isArray(out) ? out : [out]).filter(Boolean);
    if (!list.length) return;
    if (prefersReducedMotion()) {
      list.forEach((tl) => (tl.data?.final != null ? tl.seek(tl.data.final) : tl.progress(1)).pause());
      return;
    }
    ScrollTrigger.create({
      trigger: ref.current,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => list.forEach((tl) => (self.isActive ? tl.play() : tl.pause())),
    });
  }, { scope: ref, dependencies: deps });
}
