import { Link } from 'react-router';
import Seo from '../components/layout/Seo';
import PageHero from '../components/layout/PageHero';
import { ENTREPRISE } from '../data/entreprise';
import s from './Page.module.css';

// TODO(IDEX) : faire relire cette page (durée de conservation des messages, hébergeur, cadre légal gabonais).
export default function Confidentialite() {
  return (
    <>
      <Seo path="/confidentialite" />
      <PageHero title="Confidentialité" />
      <section className="band light">
        <div className={`in-w ${s.prose}`}>
          <h2>Données collectées</h2>
          <p>Le formulaire de <Link to="/contact">contact</Link> recueille votre nom, votre entreprise (facultatif), votre e-mail, votre téléphone (facultatif) et la description de votre besoin. Aucune de ces informations n’apparaît dans l’adresse des pages.</p>
          <h2>Utilisation</h2>
          <p>Ces informations servent uniquement à répondre à votre demande. Elles sont transmises par e-mail à {ENTREPRISE.email} et ne sont ni vendues ni cédées.</p>
          <h2>Protection contre les abus</h2>
          <p>Pour limiter les envois automatiques, le serveur garde pendant une heure une empreinte non réversible de l’adresse IP de l’expéditeur.</p>
          <h2>Cookies et mesure d’audience</h2>
          <p>Ce site ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience.</p>
          <h2>Vos droits</h2>
          <p>Pour consulter, corriger ou supprimer vos informations, écrivez à <a href={`mailto:${ENTREPRISE.email}`}>{ENTREPRISE.email}</a>.</p>
        </div>
      </section>
    </>
  );
}
