import { useRef } from 'react';
import { useAppear } from '../../hooks/useInView';

/** Bloc qui apparaît une fois : opacité et 36 px, 0,9 s. `d` = rang du délai (× 80 ms). */
export default function Reveal({ as: Tag = 'div', children, d = 0, style, auto = false, className = '', ...rest }) {
  const ref = useRef(null);
  useAppear(ref);
  return <Tag ref={ref} data-r="" className={`${className}${auto ? ' auto' : ''}`.trim() || undefined} style={d ? { '--d': d, ...style } : style} {...rest}>{children}</Tag>;
}
