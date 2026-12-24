import s from './Tabs.module.css';

/** Groupe de filtres (boutons à état pressé), comme dans l'annexe. */
export default function Tabs({ options, value, onChange, label, className = '' }) {
  return (
    <div className={`${s.tabs} ${className}`} role="group" aria-label={label}>
      {options.map((o) => {
        const id = typeof o === 'string' ? o : o.id;
        const text = typeof o === 'string' ? o : o.label;
        return (
          <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>{text}</button>
        );
      })}
    </div>
  );
}
