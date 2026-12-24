import { useLibrevilleClock } from '../../hooks/useLibrevilleClock';
import s from './OfficeStatus.module.css';

/** État du bureau en direct (heure de Libreville). */
export default function OfficeStatus({ className = '' }) {
  const clock = useLibrevilleClock();
  return (
    <p className={`${s.st} ${className}`}>
      <i className={`${s.dot} ${clock?.ouvert ? s.o : ''}`} aria-hidden="true" />
      <span>{clock ? `${clock.texteHeure} à Libreville · ${clock.statut}` : 'Heure de Libreville'}</span>
    </p>
  );
}
