import { forwardRef } from 'react';
import { Symbol } from '../brand/Logo';
import s from './Ticket.module.css';

/** Ticket d'intervention dessiné : perforation, symbole iD ; se complète pendant la saisie. */
const Ticket = forwardRef(function Ticket({ data, stampRef, reference }, ref) {
  const rows = [
    ['Besoin', data.pole],
    ['Sujet', data.sujet],
    ['Description', data.besoin],
    ['Rythme', data.urgence],
    ['Présence', data.presence],
    ['Nom', data.nom],
    ['Entreprise', data.entreprise],
    ['E-mail', data.email],
    ['Téléphone', data.telephone],
  ];
  return (
    <div ref={ref} className={s.ticket} aria-hidden="true">
      <div className={s.top}>
        <Symbol className={s.mark} />
        <div>
          <p className={s.t}>Ticket d’intervention</p>
          <p className={s.ref}>{reference || 'Référence attribuée à l’envoi'}</p>
        </div>
      </div>
      <div className={s.perf} />
      <dl className={s.rows}>
        {rows.map(([k, v]) => (
          <div key={k} className={v ? s.filled : ''}>
            <dt>{k}</dt>
            <dd>{v || <span className={s.blank} />}</dd>
          </div>
        ))}
      </dl>
      <div ref={stampRef} className={s.stamp}>Reçu</div>
    </div>
  );
});
export default Ticket;
