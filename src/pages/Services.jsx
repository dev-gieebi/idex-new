import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Flip } from 'gsap/Flip';
import { gsap } from '../lib/gsap';
import Seo from '../components/layout/Seo';
import SplitTitle from '../components/motion/SplitTitle';
import Reveal from '../components/motion/Reveal';
import Constellation from '../components/scenes/Constellation';
import PoleScene, { FOND_DU_POLE } from '../components/scenes/PoleScene';
import ServiceIllustration from '../components/scenes/ServiceIllustration';
import Button, { Arrow } from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import SearchField from '../components/ui/SearchField';
import Accordion, { AccordionItem } from '../components/ui/Accordion';
import { ASSISTANT, POLES, SERVICES, getService, matchService, servicesDuPole } from '../data/services';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import s from './Services.module.css';

gsap.registerPlugin(Flip);

export default function Services() {
  return (
    <>
      <Seo path="/services" />
      <section className={s.hero}>
        <div className={`in-w ${s.heroGrid}`}>
        <div className={s.heroText}>
          <SplitTitle as="h1" auto>Seize services, un seul interlocuteur</SplitTitle>
          <Reveal as="p" className="lead" d={4} auto>De l’audit au dépannage, du site web au contrôle d’accès : choisissez un domaine ou cherchez un besoin précis.</Reveal>
          <Reveal className="row" d={6} auto>
            <Button href="#besoin" arrow>De quoi avez-vous besoin ?</Button>
            <Button href="#catalogue" variant="line">Tout le catalogue</Button>
          </Reveal>
        </div>
        <Reveal className={s.heroArt} d={3} auto><Constellation /></Reveal>
        </div>
      </section>
      <Assistant />
      {POLES.map((p) => <Chapitre key={p.id} pole={p} />)}
      <Catalogue />
    </>
  );
}

function Assistant() {
  const [situation, setSituation] = useState(null);
  const [urgence, setUrgence] = useState(null);
  const sit = ASSISTANT.situations.find((x) => x.id === situation);
  const result = sit && urgence ? sit.services[urgence].map(getService) : null;
  return (
    <section id="besoin" className={`band mist ${s.assist}`} aria-labelledby="besoin-titre">
      <div className="in-w">
        <SplitTitle id="besoin-titre">De quoi avez-vous besoin ?</SplitTitle>
        <div className={s.qs}>
          <fieldset>
            <legend>Votre situation</legend>
            <div className={s.tiles}>
              {ASSISTANT.situations.map((x) => (
                <button key={x.id} type="button" aria-pressed={situation === x.id} onClick={() => setSituation(x.id)}>{x.label}</button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Votre urgence</legend>
            <div className={s.tiles}>
              {ASSISTANT.urgences.map((x) => (
                <button key={x.id} type="button" aria-pressed={urgence === x.id} onClick={() => setUrgence(x.id)}>{x.label}</button>
              ))}
            </div>
          </fieldset>
        </div>
        <div className={s.result} aria-live="polite">
          {result ? (
            <>
              <h3>Nous vous proposons</h3>
              <ul>
                {result.map((sv) => (
                  <li key={sv.slug}><Link to={`/services/${sv.slug}`}><b>{sv.nom}</b><span>{sv.repere}</span><Arrow /></Link></li>
                ))}
              </ul>
              <Button to={`/contact?service=${result[0].slug}&urgence=${urgence}`} arrow>Préparer ma demande</Button>
            </>
          ) : (
            <p className="lead">Choisissez votre situation et votre urgence : nous vous indiquons les services utiles.</p>
          )}
        </div>
      </div>
    </section>
  );
}

function Chapitre({ pole }) {
  const services = servicesDuPole(pole.id);
  return (
    <section id={pole.id} className={`band ${FOND_DU_POLE[pole.id]} ${s.chap}`} aria-labelledby={`t-${pole.id}`}>
      <div className={`in-w ${s.chapGrid}`}>
        <div>
          <SplitTitle id={`t-${pole.id}`}>{pole.nom}</SplitTitle>
          <Reveal as="p" className={`lead ${s.chapLead}`}>{pole.description}</Reveal>
          <ul className={s.list}>
            {services.map((sv) => (
              <Reveal as="li" key={sv.slug}>
                <Link to={`/services/${sv.slug}`} className="illu-hover">
                  <span className={s.thumb}><ServiceIllustration slug={sv.slug} still /></span>
                  <b>{sv.nom}</b>
                  <span>{sv.description}</span>
                  <small>{sv.repere}</small>
                  <Arrow />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className={s.sceneCol}>
          <div className={s.sceneBox}><PoleScene pole={pole.id} /></div>
        </div>
      </div>
    </section>
  );
}

function Catalogue() {
  const [pole, setPole] = useState('tous');
  const [q, setQ] = useState('');
  const [openSlug, setOpenSlug] = useState(SERVICES[0].slug);
  const list = useRef(null);
  const flipState = useRef(null);

  const change = (fn) => {
    if (list.current && !prefersReducedMotion()) flipState.current = Flip.getState(list.current.querySelectorAll('details'));
    fn();
  };

  useLayoutEffect(() => {
    const st = flipState.current;
    if (!st) return;
    flipState.current = null;
    Flip.from(st, {
      targets: list.current.querySelectorAll('details'),
      duration: 0.6,
      ease: 'idex',
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: 'idex' }),
    });
  }, [pole, q]);

  const shown = SERVICES.filter((sv) => (pole === 'tous' || sv.pole === pole) && matchService(sv, q));

  return (
    <section id="catalogue" className="band light" aria-labelledby="catalogue-titre">
      <div className="in-w">
        <SplitTitle id="catalogue-titre" className={s.catTitle}>Le catalogue complet</SplitTitle>
        <div className={s.tools}>
          <Tabs
            label="Filtrer par domaine"
            value={pole}
            onChange={(v) => change(() => { setPole(v); setOpenSlug(null); })}
            options={[{ id: 'tous', label: 'Tous' }, ...POLES.map((p) => ({ id: p.id, label: p.nom }))]}
          />
          <SearchField value={q} onChange={(v) => change(() => setQ(v))} label="Rechercher un service" placeholder="Rechercher : VPN, badge…" />
        </div>
        <p className="sr-only" aria-live="polite">{`${shown.length} service${shown.length > 1 ? 's' : ''} affiché${shown.length > 1 ? 's' : ''}`}</p>
        <div ref={list}>
          <Accordion>
            {shown.map((sv) => (
              <AccordionItem
                key={sv.slug}
                flipId={sv.slug}
                open={openSlug === sv.slug}
                onToggle={(o) => { if (o) setOpenSlug(sv.slug); else if (openSlug === sv.slug) setOpenSlug(null); }}
                title={sv.nom}
                aside={sv.repere}
              >
                <div>
                  <p>{sv.description}</p>
                  <Link to={`/contact?service=${sv.slug}`}>Demander un devis pour ce service</Link>
                  <Link to={`/services/${sv.slug}`}>Voir la fiche</Link>
                </div>
                <div>
                  <span className={s.catArt}><ServiceIllustration slug={sv.slug} /></span>
                  <ul>{sv.points.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        {shown.length ? null : (
          <p className="lead">Aucun service ne correspond à cette recherche. <Link to="/contact">Décrivez-nous votre besoin</Link>.</p>
        )}
      </div>
    </section>
  );
}
