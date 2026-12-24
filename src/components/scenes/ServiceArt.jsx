import PoleScene from './PoleScene';
import ServiceGlyph from './ServiceGlyph';
import s from './ServiceArt.module.css';

const FOND = { infogerance: '#151c17', developpement: '#f1f5ea', securite: '#17351f', materiel: '#8cc53a' };

/** Illustration d'un service : la scène de son pôle, marquée du pictogramme du service. */
export default function ServiceArt({ service, className = '' }) {
  return (
    <div className={`${s.art} ${className}`} style={{ background: FOND[service.pole] }} aria-hidden="true">
      <PoleScene pole={service.pole} />
      <span className={s.badge}><ServiceGlyph slug={service.slug} /></span>
    </div>
  );
}
