import { Fragment, useRef } from 'react';
import { useAppear } from '../../hooks/useInView';

/**
 * Titre dont les mots montent derrière un masque (55 ms de décalage, 1 s, --ease).
 * Lu d'un seul tenant : aria-label sur le titre, mots en aria-hidden.
 */
export default function SplitTitle({ as: Tag = 'h2', children, className = '', auto = false, ...rest }) {
  const ref = useRef(null);
  useAppear(ref);
  const text = String(children);
  const words = text.split(' ');
  return (
    <Tag ref={ref} className={`${className}${auto ? ' auto' : ''}`.trim() || undefined} data-s="" aria-label={text} {...rest}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true"><i style={{ '--i': i }}>{w}</i></span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}
