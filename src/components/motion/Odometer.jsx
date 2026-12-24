import { useRef } from 'react';
import { useAppear } from '../../hooks/useInView';
import s from './Odometer.module.css';

const DIGITS = [...'0123456789'];

/** Chiffres à rouleaux de l'annexe : chaque chiffre tourne en 1,8 s, décalé de 120 ms. */
export default function Odometer({ items }) {
  return (
    <dl className={`in-w ${s.nums}`}>
      {items.map((c) => <Item key={c.libelle} {...c} />)}
    </dl>
  );
}

function Item({ n, unite = '', libelle, avant = '' }) {
  const ref = useRef(null);
  useAppear(ref);
  return (
    <div ref={ref} data-r="">
      <dt>{libelle}</dt>
      <dd>
        <span className="sr-only">{`${avant ? 'moins de ' : ''}${n}${unite}`}</span>
        {avant ? <span aria-hidden="true" className={s.pre}>{avant}</span> : null}
        {[...n].map((c, k) => (
          <span key={k} className={s.g} aria-hidden="true">
            <i style={{ '--n': c, '--k': k }}>{DIGITS.map((x) => <b key={x}>{x}</b>)}</i>
          </span>
        ))}
        {unite ? <span aria-hidden="true" className={s.pre}>{unite}</span> : null}
      </dd>
    </div>
  );
}
