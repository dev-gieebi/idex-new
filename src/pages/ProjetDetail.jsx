import { useLayoutEffect, useRef } from 'react';
import { Link, useParams } from 'react-router';
import { gsap } from '../lib/gsap';
import { takeArt } from '../lib/flipStore';
import Seo from '../components/layout/Seo';
import SplitTitle from '../components/motion/SplitTitle';
import Reveal from '../components/motion/Reveal';
import ProjectArt from '../components/scenes/ProjectArt';
import Button, { Arrow } from '../components/ui/Button';
import { PROJETS, getProjet, fondSombre } from '../data/projets';
import { getService } from '../data/services';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import NotFound from './NotFound';
import s from './ProjetDetail.module.css';

export default function ProjetDetail() {
  const { slug } = useParams();
  const projet = getProjet(slug);
  const art = useRef(null);

  // L'illustration cliquée dans la galerie s'agrandit pour devenir l'ouverture (Flip).
  useLayoutEffect(() => {
    const from = takeArt(slug);
    const el = art.current;
    if (!from || !el || prefersReducedMotion()) return undefined;
    const r = el.getBoundingClientRect();
    const top = r.top + window.scrollY; // la page sera remontée en haut juste après
    const tween = gsap.fromTo(el, {
      x: from.left - r.left, y: from.top - top, scaleX: from.width / r.width, scaleY: from.height / r.height, transformOrigin: '0 0', borderRadius: 24,
    }, { x: 0, y: 0, scaleX: 1, scaleY: 1, borderRadius: 0, duration: 1, ease: 'idexIO', clearProps: 'transform,borderRadius' });
    return () => tween.kill();
  }, [slug]);

  if (!projet) return <NotFound />;
  const i = PROJETS.indexOf(projet);
  const suivant = PROJETS[(i + 1) % PROJETS.length];
  const dark = fondSombre(projet);
  const services = projet.services.map(getService).filter(Boolean);

  return (
    <>
      <Seo path={`/realisations/${slug}`} />
      <section className={`${s.hero} ${dark ? s.dark : ''}`} style={{ background: projet.couleur }}>
        <div ref={art} className={s.art} style={{ background: projet.couleur }}><ProjectArt slug={slug} /></div>
        <div className={`in-w ${s.heroText}`}>
          <SplitTitle as="h1" auto>{projet.client}</SplitTitle>
          <Reveal as="p" className={s.sub} d={4} auto>{projet.secteur}</Reveal>
        </div>
      </section>
      <section className="band light">
        <div className={`in-w ${s.grid}`}>
          <Reveal as="dl" className={s.facts}>
            <div><dt>Client</dt><dd>{projet.nomComplet}</dd></div>
            <div><dt>Secteur</dt><dd>{projet.secteur}</dd></div>
            <div><dt>Prestation</dt><dd>{projet.categorie}</dd></div>
            <div><dt>Ancienneté</dt><dd>{projet.repere}</dd></div>
          </Reveal>
          <div>
            <Reveal as="p" className={s.desc} d={1}>{projet.description}</Reveal>
            {services.length ? (
              <Reveal d={2} className={s.svc}>
                <h2 className="h3">Services concernés</h2>
                <ul>{services.map((sv) => <li key={sv.slug}><Link to={`/services/${sv.slug}`}>{sv.nom}<Arrow /></Link></li>)}</ul>
              </Reveal>
            ) : null}
            <Reveal d={3}><Button to={`/contact?pole=${projet.categorie === 'Infogérance' ? 'infogerance' : 'developpement'}`} arrow>Demander un projet similaire</Button></Reveal>
          </div>
        </div>
      </section>
      <section className={s.next} aria-label="Projet suivant" style={{ background: suivant.couleur }} data-dark={fondSombre(suivant) || undefined}>
        <Link to={`/realisations/${suivant.slug}`} className={s.nextLink}>
          <span>Projet suivant</span>
          <b>{suivant.client}</b>
          <Arrow />
        </Link>
      </section>
    </>
  );
}
