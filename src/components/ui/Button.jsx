import { forwardRef, useImperativeHandle, useRef } from 'react';
import { Link } from 'react-router';
import { useMagnetic } from './Magnetic';
import s from './Button.module.css';

export const Arrow = ({ className, style }) => (
  <svg className={className} style={style} height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
    <path d="M2 10h15M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" />
  </svg>
);

/**
 * Bouton de l'annexe : remplissage qui monte au survol, flèche qui avance, effet magnétique.
 * variant : solid (vert) | line (contour) | ink (sombre, sur aplat vert)
 */
const Button = forwardRef(function Button({ to, href, children, variant = 'solid', arrow = false, magnetic = true, small = false, className = '', state, ...rest }, fwd) {
  const ref = useRef(null);
  useImperativeHandle(fwd, () => ref.current);
  useMagnetic(ref, magnetic);
  const cls = `${s.btn} ${s[variant]} ${small ? s.small : ''} ${className}`;
  const inner = <>{children}{arrow ? <Arrow /> : null}</>;
  if (to) return <Link ref={ref} to={to} state={state} className={cls} {...rest}>{inner}</Link>;
  if (href) return <a ref={ref} href={href} className={cls} {...rest}>{inner}</a>;
  return <button ref={ref} type="button" className={cls} {...rest}>{inner}</button>;
});
export default Button;
