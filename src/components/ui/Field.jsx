import { forwardRef, useId } from 'react';
import s from './Field.module.css';

/** Champ libellé avec message d'erreur relié (aria-describedby). */
const Field = forwardRef(function Field({ label, error, hint, as = 'input', optional = false, className = '', ...rest }, ref) {
  const id = useId();
  const Tag = as;
  const desc = [hint ? `${id}-h` : null, error ? `${id}-e` : null].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`${s.field} ${className}`}>
      <label htmlFor={id}>{label}{optional ? <span className={s.opt}> (facultatif)</span> : null}</label>
      {hint ? <p id={`${id}-h`} className={s.hint}>{hint}</p> : null}
      <Tag ref={ref} id={id} className={s.input} aria-invalid={error ? true : undefined} aria-describedby={desc} {...rest} />
      {error ? <p id={`${id}-e`} className={s.err} role="alert">{error}</p> : null}
    </div>
  );
});
export default Field;
