import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Logo } from '../brand/Logo';
import Button from '../ui/Button';
import MobileMenu from './MobileMenu';
import { lockScroll } from '../../lib/smoothScroll';
import s from './Header.module.css';

/** En-tête de l'annexe : transparent puis --ink après 60 px, caché en descendant au-delà de 500 px. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const top = useRef(null);
  const bar = useRef(null);
  const burger = useRef(null);
  const { pathname } = useLocation();
  // Ouvertures claires (fiches projet) : l'en-tête est sombre dès le haut de page.
  const forceSolid = useRef(false);
  forceSolid.current = pathname.startsWith('/realisations/') && pathname.length > 14;

  useEffect(() => {
    let ly = window.scrollY;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = top.current;
      if (!el) return;
      const y = window.scrollY;
      const h = window.innerHeight;
      const dy = y - ly;
      ly = y;
      el.classList.toggle(s.solid, y > 60 || forceSolid.current);
      if (Math.abs(dy) > 3) el.classList.toggle(s.up, dy > 0 && y > 500 && !el.classList.contains(s.open) && !el.contains(document.activeElement));
      const max = document.documentElement.scrollHeight - h || 1;
      bar.current.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) burger.current?.focus();
  }, []);

  useEffect(() => {
    close(false);
    top.current?.classList.remove(s.up);
    top.current?.classList.toggle(s.solid, window.scrollY > 60 || forceSolid.current);
  }, [pathname, close]);
  useEffect(() => { lockScroll(open); }, [open]);

  return (
    <header ref={top} className={`${s.top} ${open ? s.open : ''}`}>
      <Link className={s.lg} to="/" aria-label="IDEX SARL, accueil"><Logo /></Link>
      <MobileMenu open={open} onClose={close} container={top} />
      <Button to="/contact" small className={s.cta}>Demander un devis</Button>
      <button
        ref={burger}
        type="button"
        className={s.bg}
        aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen((o) => !o)}
      ><i /><i /></button>
      <span ref={bar} className={s.bar} aria-hidden="true" />
    </header>
  );
}
