import { Link, useParams } from 'react-router';
import Seo from '../components/layout/Seo';
import SplitTitle from '../components/motion/SplitTitle';
import Reveal from '../components/motion/Reveal';
import ProgressLine from '../components/motion/ProgressLine';
import ServiceIllustration from '../components/scenes/ServiceIllustration';
import ProjectArt from '../components/scenes/ProjectArt';
import { FOND_DU_POLE } from '../components/scenes/PoleScene';
import Button, { Arrow } from '../components/ui/Button';
import { Check } from '../components/ui/Icons';
import { METHODE, getPole, getService, servicesDuPole } from '../data/services';
import { projetsDuService } from '../data/projets';
import NotFound from './NotFound';
import s from './ServiceDetail.module.css';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFound />;
  const pole = getPole(service.pole);
  const voisins = servicesDuPole(service.pole).filter((v) => v.slug !== slug);
  const projets = projetsDuService(slug);

  return (
    <>
      <Seo path={`/services/${slug}`} />
      <section className={s.hero}>
        <div className={`in-w ${s.heroGrid}`}>
          <div>
            <Reveal as="p" className={s.crumb} auto>
              <Link to="/services">Services</Link> · <Link to={`/services#${pole.id}`}>{pole.nom}</Link>
            </Reveal>
            <SplitTitle as="h1" auto className={s.h1}>{service.nom}</SplitTitle>
            <Reveal as="p" className="lead" d={4} auto>{service.description}</Reveal>
            <Reveal className={s.cta} d={6} auto>
              <Button to={`/contact?service=${slug}`} arrow>Demander un devis pour ce service</Button>
              <p className={s.repere}>{service.repere}</p>
            </Reveal>
          </div>
          <Reveal d={3} auto className={s.art}><ServiceIllustration slug={slug} /></Reveal>
        </div>
      </section>

      <section className="band light" aria-labelledby="compris">
        <div className={`in-w ${s.two}`}>
          <SplitTitle id="compris">Ce qui est compris</SplitTitle>
          <ul className={s.checks}>
            {service.points.map((p, i) => (
              <Reveal as="li" key={p} d={i}><Check className={s.check} />{p}</Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="deroule">
        <div className={`in-w ${s.two}`}>
          <div className={s.sticky}>
            <SplitTitle id="deroule">Comment ça se passe</SplitTitle>
            <Reveal as="p" className="lead">Quatre étapes, un interlocuteur unique et des points réguliers.</Reveal>
          </div>
          <ProgressLine steps={METHODE} />
        </div>
      </section>

      {projets.length ? (
        <section className="band mist" aria-labelledby="realise">
          <div className="in-w">
            <SplitTitle id="realise" className={s.mb}>{projets.length > 1 ? 'Réalisé pour nos clients' : 'Réalisé pour un client'}</SplitTitle>
            <div className={s.projets}>
              {projets.map((p) => (
                <Reveal key={p.slug}>
                  <Link to={`/realisations/${p.slug}`} className={s.projet}>
                    <span className={s.im} style={{ background: p.couleur }}><ProjectArt slug={p.slug} /></span>
                    <span className={s.pt}>
                      <b>{p.client}</b>
                      <span>{p.description}</span>
                      <small>{p.repere}</small>
                    </span>
                    <Arrow />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {voisins.length ? (
        <section className={`band ${FOND_DU_POLE[pole.id]}`} aria-labelledby="voisins">
          <div className="in-w">
            <SplitTitle id="voisins" className={s.mb}>{`Aussi en ${pole.nom.toLowerCase()}`}</SplitTitle>
            <ul className={s.voisins}>
              {voisins.map((v) => (
                <li key={v.slug}>
                  <Link to={`/services/${v.slug}`}><b>{v.nom}</b><span>{v.repere}</span><Arrow /></Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}

