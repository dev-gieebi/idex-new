import Seo from '../components/layout/Seo';
import PageHero from '../components/layout/PageHero';
import { ENTREPRISE } from '../data/entreprise';
import s from './Page.module.css';

const A_FOURNIR = 'Information à fournir par IDEX.';

export default function MentionsLegales() {
  return (
    <>
      <Seo path="/mentions-legales" />
      <PageHero title="Mentions légales" />
      <section className="band light">
        <div className={`in-w ${s.prose}`}>
          <h2>Éditeur du site</h2>
          <p>{ENTREPRISE.nom} ({ENTREPRISE.nomLong}), société de services informatiques créée le {ENTREPRISE.creationTexte}.<br />{ENTREPRISE.adressePostale}<br />Téléphone : <a href={`tel:${ENTREPRISE.telephoneLien}`}>{ENTREPRISE.telephone}</a><br />E-mail : <a href={`mailto:${ENTREPRISE.email}`}>{ENTREPRISE.email}</a></p>
          {/* TODO(IDEX) : RCCM, NIF, forme juridique complète et capital, adresse du siège. */}
          <p>RCCM, NIF et adresse du siège : {A_FOURNIR}</p>
          <h2>Responsable de la publication</h2>
          {/* TODO(IDEX) : nom et fonction du responsable de la publication. */}
          <p>{A_FOURNIR}</p>
          <h2>Hébergement</h2>
          {/* TODO(IDEX) : raison sociale, adresse et téléphone de l'hébergeur (LWS, à confirmer). */}
          <p>{A_FOURNIR}</p>
          <h2>Propriété intellectuelle</h2>
          <p>Les textes, illustrations et le logo de ce site appartiennent à {ENTREPRISE.nom}. Toute reproduction sans autorisation écrite est interdite.</p>
          <h2>Cartographie</h2>
          <p>La carte de la page Réalisations est dessinée à partir des contours Natural Earth, dans le domaine public.</p>
        </div>
      </section>
    </>
  );
}
