import { useEffect, useState } from 'react';

let shared = null;
const callbacks = new WeakMap();

/** Observateur partagé des apparitions (annexe : threshold .12, rootMargin bas -6 %). */
function appearObserver() {
  if (!shared) {
    shared = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        callbacks.get(e.target)?.();
        shared.unobserve(e.target);
        callbacks.delete(e.target);
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  }
  return shared;
}

/** Ajoute la classe `on` une seule fois quand l'élément entre dans l'écran. */
export function useAppear(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = appearObserver();
    callbacks.set(el, () => el.classList.add('on'));
    io.observe(el);
    return () => { io.unobserve(el); callbacks.delete(el); };
  }, [ref]);
}

/** true tant que l'élément est (presque) visible. */
export function useInView(ref, { rootMargin = '0px', once = false } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting && once) io.disconnect();
    }, { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, once]);
  return inView;
}
