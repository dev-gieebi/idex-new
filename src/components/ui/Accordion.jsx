import s from './Accordion.module.css';

/** Ligne dépliable (details/summary) de l'annexe. */
export function AccordionItem({ id, open, onToggle, title, aside, children, flipId }) {
  return (
    <details id={id} className={s.item} open={open} data-flip-id={flipId} onToggle={(e) => onToggle?.(e.currentTarget.open)}>
      <summary><b>{title}</b>{aside ? <span>{aside}</span> : null}<i aria-hidden="true" /></summary>
      <div className={s.bd}>{children}</div>
    </details>
  );
}

export default function Accordion({ children, className = '' }) {
  return <div className={`${s.sv} ${className}`}>{children}</div>;
}
