import s from './Field.module.css';

export default function SearchField({ value, onChange, label, placeholder }) {
  return (
    <input className={s.input} type="search" value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} placeholder={placeholder} />
  );
}
