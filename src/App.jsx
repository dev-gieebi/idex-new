import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useLocation, useRoutes } from 'react-router';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CtaBand from './components/layout/CtaBand';
import PageTransition, { goClass } from './components/layout/PageTransition';
import { routes, preloadRoute, SANS_CTA } from './routes';
import { ScrollTrigger } from './lib/gsap';
import { scrollToTop, startSmoothScroll, stopSmoothScroll, getLenis } from './lib/smoothScroll';
import { prefersReducedMotion } from './hooks/useReducedMotion';

// Annexe : l'écran est couvert entre 42 % et 58 % de 1,1 s ; la page change à 500 ms.
const SWAP_AT = 500;

const sameDoc = (a, b) => a.pathname === b.pathname && a.search === b.search;

function focusTitle() {
  const h1 = document.querySelector('main h1');
  if (!h1) return;
  h1.setAttribute('tabindex', '-1');
  h1.focus({ preventScroll: true });
}

function scrollToHash(hash) {
  if (!hash) return false;
  const el = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!el) return false;
  const y = el.getBoundingClientRect().top + window.scrollY - 90;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo(0, y);
  return true;
}

export default function App() {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const curtain = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    startSmoothScroll();
    // Le code d'une page se charge dès qu'on survole, cible ou touche un lien vers elle.
    const intent = (e) => {
      const a = e.target.closest?.('a[href^="/"]');
      if (a) preloadRoute(new URL(a.href).pathname).catch(() => {});
    };
    for (const ev of ['pointerover', 'focusin', 'touchstart']) document.addEventListener(ev, intent, { passive: true });
    if (location.hash) requestAnimationFrame(() => scrollToHash(location.hash));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      stopSmoothScroll();
      for (const ev of ['pointerover', 'focusin', 'touchstart']) document.removeEventListener(ev, intent);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (first.current) { first.current = false; return undefined; }
    if (sameDoc(location, shown)) {
      setShown(location);
      if (!scrollToHash(location.hash)) scrollToTop(!prefersReducedMotion());
      return undefined;
    }

    let cancelled = false;
    const swap = async () => {
      await preloadRoute(location.pathname).catch(() => {});
      if (cancelled) return;
      flushSync(() => setShown(location));
      if (!scrollToHash(location.hash)) scrollToTop();
      focusTitle();
      // Le recalcul des épinglages déplace parfois le titre dans le DOM : on redonne le focus ensuite.
      requestAnimationFrame(() => { ScrollTrigger.refresh(); focusTitle(); });
    };

    // Sans rideau : mouvement réduit, ou illustration agrandie vers la fiche projet (GSAP Flip).
    if (prefersReducedMotion() || location.state?.flip) {
      swap();
      return () => { cancelled = true; };
    }

    const el = curtain.current;
    const go = goClass();
    el.classList.remove(go);
    el.style.animationPlayState = '';
    void el.offsetWidth;
    el.classList.add(go);
    const end = () => el.classList.remove(go);
    el.addEventListener('animationend', end, { once: true });
    const timer = setTimeout(() => {
      // Si la page n'est pas encore chargée, le rideau reste en place jusqu'à ce qu'elle le soit.
      el.style.animationPlayState = 'paused';
      swap().then(() => { el.style.animationPlayState = ''; });
    }, SWAP_AT);

    return () => { cancelled = true; clearTimeout(timer); el.removeEventListener('animationend', end); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key]);

  const page = useRoutes(routes, shown);

  return (
    <>
      <a href="#contenu" className="skip">Aller au contenu</a>
      <Header />
      <main id="contenu" tabIndex={-1}>
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>{page}</Suspense>
        {SANS_CTA.includes(shown.pathname) ? null : <CtaBand key={shown.pathname} />}
      </main>
      <Footer />
      <PageTransition ref={curtain} />
    </>
  );
}
