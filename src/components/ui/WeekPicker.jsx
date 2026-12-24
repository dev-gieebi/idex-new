import { useId } from 'react';
import { presenceTexte } from '../../data/entreprise';
import s from './WeekPicker.module.css';

const JOURS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
// Ordre de remplissage des demi-journées (annexe).
const ORD = [2, 6, 0, 8, 4, 3, 7, 1];

/** Sélecteur de jours de présence : d'une demi-journée (1) à quatre jours (8). */
export default function WeekPicker({ value, onChange, label = 'Présence de votre infogérant', note, children, className = '' }) {
  const id = useId();
  const on = ORD.slice(0, value);
  const texte = `${presenceTexte(value)} par semaine`;
  return (
    <div className={`${s.wk} ${className}`}>
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id} aria-live="polite">{texte}</output>
      <div className={s.days} aria-hidden="true">
        {JOURS.map((j, d) => (
          <div key={j}>
            {[d * 2, d * 2 + 1].map((h) => {
              const k = on.indexOf(h);
              return <i key={h} className={k >= 0 ? s.f : ''} style={{ '--dl': `${Math.max(0, k) * 45}ms` }} />;
            })}
            {j}
          </div>
        ))}
      </div>
      <input
        id={id}
        type="range"
        min="1"
        max="8"
        step="1"
        value={value}
        aria-valuetext={texte}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--p': `${((value - 1) / 7) * 100}%` }}
      />
      {note ? <small>{note}</small> : null}
      {children}
    </div>
  );
}
