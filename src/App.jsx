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

/**
 * Va à l'ancre une fois la mise en page stable : pendant l'hydratation et le chargement
 * des polices, la section peut mesurer 0 px ou se déplacer.
 */
function scrollToHashWhenReady(hash, tries = 240, last = null, stable = 0) {
  const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!el) return;
  const r = el.getBoundingClientRect();
  const pos = Math.round(r.top + window.scrollY);
  const ok = r.height > 0 && pos === last;
  if (ok && stable >= 6) { scrollToHash(hash); keepAnchor(el); return; }
  if (tries > 0) requestAnimationFrame(() => scrollToHashWhenReady(hash, tries - 1, pos, ok ? stable + 1 : 0));
  else scrollToHash(hash);
}

/** Pendant ~1,5 s, recale l'ancre si la mise en page bouge encore ; s'arrête dès que la personne défile. */
function keepAnchor(el) {
  let frames = 90;
  let user = false;
  const stop = () => { user = true; };
  const evs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
  evs.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }));
  const tick = () => {
    if (user || frames-- <= 0) { evs.forEach((e) => window.removeEventListener(e, stop)); return; }
    const top = el.getBoundingClientRect().top;
    if (Math.abs(top - 90) > 4) scrollToHash(`#${el.id}`);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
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
    // Ancre dans l'adresse (ex. /services#infogerance) : on y va une fois la police chargée et les déclencheurs recalculés.
    const hash = location.hash;
    if (hash) scrollToHashWhenReady(hash);
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      ScrollTrigger.refresh();
      if (hash && window.location.hash === hash) scrollToHashWhenReady(hash);
    });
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
