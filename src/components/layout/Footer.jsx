import { Link } from 'react-router';
import { ENTREPRISE, LEGAL_NAV, NAVIGATION } from '../../data/entreprise';
import { Logo } from '../brand/Logo';
import s from './Footer.module.css';

/** Pied de page de l'annexe, avec les liens légaux. */
export default function Footer() {
  return (
    <footer className={s.ft}>
      <div className="in-w">
        <div className={s.c}>
          <div>
            <Link to="/" aria-label="IDEX SARL, accueil" className={s.logo}><Logo /></Link>
            <p className={s.tag}>{ENTREPRISE.piedDePage}</p>
          </div>
          <div>
            <h2 className={s.h}>Le site</h2>
            <ul>{NAVIGATION.slice(1).map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className={s.h}>Nous suivre</h2>
            <ul>{ENTREPRISE.reseaux.map((r) => <li key={r.nom}><a href={r.url} rel="noopener">{r.nom}</a></li>)}</ul>
          </div>
          <div>
            <h2 className={s.h}>Nous joindre</h2>
            <ul>
              <li><a href={`tel:${ENTREPRISE.telephoneLien}`}>{ENTREPRISE.telephone}</a></li>
              <li><a href={`mailto:${ENTREPRISE.email}`}>{ENTREPRISE.email}</a></li>
            </ul>
            <p className={s.addr}>{ENTREPRISE.adressePostale.replace(', Gabon', '')}</p>
          </div>
        </div>
        <div className={s.lg2}>
          <p>© {__BUILD_YEAR__} {ENTREPRISE.nom}. Tous droits réservés.</p>
          <ul>{LEGAL_NAV.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
