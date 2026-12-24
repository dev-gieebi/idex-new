import { forwardRef } from 'react';
import { Symbol } from '../brand/Logo';
import s from './PageTransition.module.css';

/** Rideau vert de l'annexe (.wipe) : 1,1 s, de bas en haut. Piloté par App. */
const PageTransition = forwardRef(function PageTransition(_, ref) {
  return (
    <div ref={ref} className={s.wipe} aria-hidden="true">
      <Symbol className={s.mark} />
    </div>
  );
});
export const goClass = () => s.go;
export default PageTransition;
