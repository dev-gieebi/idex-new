import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router';
import Seo from '../components/layout/Seo';
import SplitTitle from '../components/motion/SplitTitle';
import Reveal from '../components/motion/Reveal';
import Marquee from '../components/motion/Marquee';
import Odometer from '../components/motion/Odometer';
import ProgressLine from '../components/motion/ProgressLine';
import ScrollWords from '../components/motion/ScrollWords';
import ParticleField from '../components/particles/ParticleField';
import { DRAW } from '../components/particles/shapes';
import Button, { Arrow } from '../components/ui/Button';
import WeekPicker from '../components/ui/WeekPicker';
import { GarantieIcon } from '../components/ui/Icons';
import { ACCUEIL, CHIFFRES, GARANTIES, TEMOIGNAGES } from '../data/entreprise';
import { METHODE, POLES, servicesDuPole } from '../data/services';
import { PROJETS, libelleCategorie } from '../data/projets';
import { useLibrevilleClock } from '../hooks/useLibrevilleClock';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import s from './Accueil.module.css';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function Accueil() {
  const stage = useRef(null);
  const hero = useRef(null);

  // Progression du nuage (annexe) : 0 = logo, puis serveur, code, bouclier, écran au fil des 4 pôles.
  const getProgress = useCallback(() => {
    const st = stage.current;
    if (!st) return 0;
    const r = st.getBoundingClientRect();
    const hh = hero.current.offsetHeight;
    const ph = (r.height - hh) / 4;
    const y = -r.top;
    const half = (hh + ph) / 2;
    return clamp(y / half < 1 ? y / half : 1 + (y - half) / ph, 0, 4);
  }, []);

  return (
    <>
      <Seo path="/" />
      <div className={s.stage} ref={stage}>
        <div className={s.cvw}>
          <div className={s.cv}><ParticleField shapes={DRAW} getProgress={getProgress} /></div>
        </div>
        <Hero refHero={hero} />
        {POLES.map((p, k) => <Pole key={p.id} pole={p} first={k === 0} />)}
      </div>
      <Marquee items={ACCUEIL.bandeau} />
      <TempsPartage />
      <section className={`band ${s.numsBand}`} aria-label="IDEX en chiffres"><Odometer items={CHIFFRES} /></section>
      <section className="band">
        <div className={`in-w ${s.met}`}>
          <div>
            <SplitTitle>{ACCUEIL.methodeTitre}</SplitTitle>
            <Reveal as="p" className="lead">{ACCUEIL.methodeChapo}</Reveal>
          </div>
          <ProgressLine steps={METHODE} />
        </div>
      </section>
      <References />
      <Temoignages />
    </>
  );
}

function Hero({ refHero }) {
  const clock = useLibrevilleClock();
  return (
    <section className={s.hero} ref={refHero}>
      <SplitTitle as="h1" auto>{ACCUEIL.titre}</SplitTitle>
      <Reveal as="p" className="lead" d={5} auto>{ACCUEIL.chapo}</Reveal>
      <Reveal className="row" d={7} auto>
        <Button to="/contact" arrow>{ACCUEIL.boutonPrincipal}</Button>
        <Button to="/services" variant="line">{ACCUEIL.boutonSecondaire}</Button>
      </Reveal>
      <Reveal as="p" className={s.now} d={9} auto>
        <b>{clock ? clock.texteHeure : '--:--'}</b> à Libreville<br />
        <span>{clock ? clock.statut : ' '}</span>
      </Reveal>
    </section>
  );
}

function Pole({ pole, first }) {
  const services = servicesDuPole(pole.id);
  return (
    <section className={s.pole} aria-labelledby={`pole-${pole.id}`}>
      <div>
        <SplitTitle id={`pole-${pole.id}`}>{pole.nom}</SplitTitle>
        <Reveal as="p" className="lead">{pole.description}</Reveal>
        <Reveal as="ul">
          {services.slice(0, 4).map((sv) => (
            <li key={sv.slug}><Link to={`/services/${sv.slug}`}>{sv.nom}<Arrow /></Link></li>
          ))}
        </Reveal>
        {first ? (
          <Reveal><Button to={`/services#${pole.id}`} variant="line">{`Les ${services.length} services d’infogérance`}</Button></Reveal>
        ) : null}
      </div>
    </section>
  );
}

function TempsPartage() {
  const [n, setN] = useState(4);
  return (
    <section className="band light">
      <div className="in-w">
        <ScrollWords text={ACCUEIL.phrase} className={s.say} />
        <div className={s.plan}>
          <Reveal>
            <h3>{ACCUEIL.principeTitre}</h3>
            <p className="lead">{ACCUEIL.principe}</p>
          </Reveal>
          <Reveal d={1}>
            <WeekPicker value={n} onChange={setN} label={ACCUEIL.presenceLabel} note={ACCUEIL.presenceNote}>
              <Button to={`/contact?pole=infogerance&jours=${n}`} arrow>{ACCUEIL.presenceBouton}</Button>
            </WeekPicker>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function References() {
  return (
    <section className={`band light ${s.refsBand}`}>
      <div className="in-w">
        <div className={s.hd}>
          <SplitTitle>{ACCUEIL.refsTitre}</SplitTitle>
          <Button to="/realisations">{ACCUEIL.refsBouton}</Button>
        </div>
        <ul className={s.refs}>
          {PROJETS.map((p) => (
            <li key={p.slug}>
              <Link to={`/realisations/${p.slug}`}>
                <b>{p.client}</b><span>{p.secteur}</span><span>{libelleCategorie(p)}</span><Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Temoignages() {
  const quo = useRef(null);
  const step = (d) => {
    const el = quo.current;
    el.scrollBy({ left: d * el.querySelector('figure').offsetWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };
  return (
    <section className={`band mist ${s.quoBand}`}>
      <div className={s.pad}>
        <div className={`in-w ${s.hd}`}>
          <SplitTitle>{ACCUEIL.temoignagesTitre}</SplitTitle>
          <div className="row">
            <Button variant="line" aria-label="Témoignage précédent" onClick={() => step(-1)}><Arrow style={{ rotate: '180deg' }} /></Button>
            <Button variant="line" aria-label="Témoignage suivant" onClick={() => step(1)}><Arrow /></Button>
          </div>
        </div>
      </div>
      {/* Zone défilante atteignable au clavier (flèches gauche/droite). */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div className={s.quo} ref={quo} tabIndex={0} role="region" aria-label="Témoignages">
        {TEMOIGNAGES.map((t) => (
          <figure key={t.client}>
            <blockquote>{t.texte}</blockquote>
            <figcaption><b>{t.client}</b>{t.role}</figcaption>
          </figure>
        ))}
      </div>
      <div className={s.pad}>
        <div className={`in-w ${s.eng}`}>
          {GARANTIES.map((g, i) => (
            <Reveal key={g.id} d={i}>
              <GarantieIcon id={g.id} />
              <h3>{g.titre}</h3>
              <p>{g.texte}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
