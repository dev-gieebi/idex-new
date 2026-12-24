import { useEffect } from 'react';
import { NavLink } from 'react-router';
import { NAVIGATION } from '../../data/entreprise';
import s from './MobileMenu.module.css';

/**
 * Navigation principale. Au-delà de 860 px : liens en ligne. En dessous : menu plein écran
 * ouvert par clip-path (annexe), focus piégé dans l'en-tête, fermeture avec Échap.
 */
export default function MobileMenu({ open, onClose, container }) {
  useEffect(() => {
    const onKey = (e) => {
      if (!open) return;
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (e.key !== 'Tab') return;
      const f = [...container.current.querySelectorAll('a[href], button')].filter((el) => el.offsetParent !== null);
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose, container]);

  return (
    <nav id="menu" className={`${s.nav} ${open ? s.open : ''}`} aria-label="Menu principal">
      {NAVIGATION.map((l) => (
        <NavLink key={l.to} to={l.to} end={l.to === '/'} className={s.a}>{l.label}</NavLink>
      ))}
    </nav>
  );
}
