import { useEffect, useState } from 'react';
import { ENTREPRISE } from '../data/entreprise';

const TZ = 'Africa/Libreville';
const JOURS = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 };

export function libreville(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: TZ, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  const jour = JOURS[parts.weekday];
  const heure = Number(parts.hour);
  const minute = Number(parts.minute);
  const { jours, debut, fin } = ENTREPRISE.horaires;
  const ouvert = jours.includes(jour) && heure >= debut && heure < fin;
  return {
    jour,
    heure,
    minute,
    texteHeure: `${parts.hour} h ${parts.minute}`,
    ouvert,
    statut: ouvert ? ENTREPRISE.horaires.ouvert : ENTREPRISE.horaires.ferme,
  };
}

/** Heure de Libreville, mise à jour chaque minute. `null` avant hydratation. */
export function useLibrevilleClock() {
  const [etat, setEtat] = useState(null);
  useEffect(() => {
    let timer;
    const tick = () => {
      setEtat(libreville());
      timer = setTimeout(tick, 15000);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);
  return etat;
}
