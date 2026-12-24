import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Flip } from 'gsap/Flip';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { getLenis } from '../lib/smoothScroll';
import { rememberArt } from '../lib/flipStore';
import Seo from '../components/layout/Seo';
import SplitTitle from '../components/motion/SplitTitle';
import Reveal from '../components/motion/Reveal';
import ProjectArt from '../components/scenes/ProjectArt';
import AfricaMap from '../components/scenes/AfricaMap';
import Button, { Arrow } from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import { CARTE, CATEGORIES, FRISE, PROJETS, fondSombre } from '../data/projets';
import { TEMOIGNAGES } from '../data/entreprise';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import s from './Realisations.module.css';

gsap.registerPlugin(Flip);

const DESKTOP = '(min-width: 861px) and (prefers-reduced-motion: no-preference)';

/** Lien vers la fiche : l'illustration s'agrandit pour devenir l'ouverture (sans rideau). */
function ProjetLink({ projet, artRef, children, className, ...rest }) {
  return (
    <Link
      to={`/realisations/${projet.slug}`}
      state={{ flip: true }}
      className={className}
      onClick={() => rememberArt(projet.slug, artRef?.current)}
      {...rest}
    >{children}</Link>
  );
}

export default function Realisations() {
  return (
    <>
      <Seo path="/realisations" />
      <Ouverture />
      <Galerie />
      <Frise />
      <section className={`band ${s.mapBand}`} aria-labelledby="carte-titre">
        <div className={`in-w ${s.mapGrid}`}>
          <div>
            <SplitTitle id="carte-titre">{CARTE.titre}</SplitTitle>
            <Reveal as="p" className="lead">{CARTE.texte}</Reveal>
            <Reveal as="ul" className={s.pays}>{CARTE.pays.map((p) => <li key={p}>{p}</li>)}</Reveal>
          </div>
          <AfricaMap />
        </div>
      </section>
      <Grille />
      <Temoignages />
    </>
  );
}

function Ouverture() {
  const box = useRef(null);
  const peek = useRef(null);
  const [cur, setCur] = useState(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const xTo = gsap.quickTo(peek.current, 'x', { duration: 0.7, ease: 'power3' });
      const yTo = gsap.quickTo(peek.current, 'y', { duration: 0.7, ease: 'power3' });
      const move = (e) => { const r = box.current.getBoundingClientRect(); xTo(e.clientX - r.left + 28); yTo(e.clientY - r.top - 110); };
      box.current.addEventListener('pointermove', move);
      return () => box.current?.removeEventListener('pointermove', move);
    });
    return () => mm.revert();
  }, { scope: box });
  const p = PROJETS.find((x) => x.slug === cur);
  return (
    <section className={s.hero} ref={box}>
      <div className="in-w">
        <SplitTitle as="h1" auto className={s.h1}>Des clients suivis dans la durée</SplitTitle>
        <Reveal as="p" className="lead" d={4} auto>Ports, restauration, automobile, travaux publics, immobilier, environnement : nos premiers clients de 2021 travaillent toujours avec nous.</Reveal>
        <Reveal as="ul" className={s.names} d={6} auto onPointerLeave={() => setCur(null)}>
          {PROJETS.map((x) => (
            <li key={x.slug}>
              <Link
                to={`/realisations/${x.slug}`}
                onPointerEnter={() => setCur(x.slug)}
                onFocus={() => setCur(null)}
              >{x.client}</Link>
            </li>
          ))}
        </Reveal>
      </div>
      <div ref={peek} className={`${s.peek} ${p ? s.peekOn : ''}`} style={{ background: p?.couleur }} aria-hidden="true">
        {p ? <ProjectArt slug={p.slug} /> : null}
      </div>
    </section>
  );
}

function Galerie() {
  const sec = useRef(null);
  const track = useRef(null);
  const st = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      const panels = gsap.utils.toArray(`.${s.panel}`);
      const dist = () => track.current.scrollWidth - window.innerWidth;
      const tween = gsap.to(track.current, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: sec.current,
          pin: true,
          start: 'top top',
          end: () => `+=${Math.min(window.innerHeight * 2.5, dist())}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      st.current = tween.scrollTrigger;
      panels.forEach((panel) => {
        const art = panel.querySelector(`.${s.art} svg`);
        gsap.fromTo(art, { xPercent: -14 }, { xPercent: 14, ease: 'none', scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
        const mv = panel.querySelectorAll('.mv');
        const mv2 = panel.querySelectorAll('.mv2');
        const tl = gsap.timeline({ scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left 75%', end: 'right 25%', scrub: true } });
        if (mv.length) tl.fromTo(mv, { x: -30 }, { x: 46, ease: 'none' }, 0);
        if (mv2.length) tl.fromTo(mv2, { rotation: 0 }, { rotation: 180, ease: 'none', transformOrigin: '50% 50%' }, 0);
      });
      return () => { st.current = null; };
    });
    return () => mm.revert();
  }, { scope: sec });

  // Clavier : quand un lien de panneau reçoit le focus, la page défile jusqu'à ce panneau.
  const onFocus = (e) => {
    const t = st.current;
    const panel = e.target.closest(`.${s.panel}`);
    if (!t || !panel) return;
    const max = track.current.scrollWidth - window.innerWidth;
    const ratio = Math.min(1, Math.max(0, (panel.offsetLeft - window.innerWidth * 0.15) / max));
    const y = t.start + (t.end - t.start) * ratio;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
  };

  return (
    <section ref={sec} className={s.gal} aria-labelledby="galerie-titre">
      <h2 id="galerie-titre" className="sr-only">Les réalisations, une par une</h2>
      <ul ref={track} className={s.track} onFocusCapture={onFocus}>
        {PROJETS.map((p) => <Panneau key={p.slug} p={p} />)}
      </ul>
    </section>
  );
}

function Panneau({ p }) {
  const art = useRef(null);
  const dark = fondSombre(p);
  return (
    <li className={s.panel}>
      <div ref={art} className={s.art} style={{ background: p.couleur }}><ProjectArt slug={p.slug} /></div>
      <div className={s.meta}>
        <h3>{p.client}</h3>
        <p className={s.sect}>{p.secteur} · {p.categorie}</p>
        <p>{p.description}</p>
        <p className={s.rep}>{p.repere}</p>
        <ProjetLink projet={p} artRef={art} className={s.more} data-dark={dark || undefined}>
          Voir le projet<span className="sr-only"> {p.client}</span><Arrow />
        </ProjetLink>
      </div>
    </li>
  );
}

function Frise() {
  const box = useRef(null);
  useGSAP(() => {
    const line = box.current.querySelector(`.${s.fill}`);
    const items = gsap.utils.toArray(`.${s.event}`);
    if (prefersReducedMotion()) { gsap.set(line, { scaleY: 1 }); items.forEach((el) => el.classList.add(s.hit)); return; }
    gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: box.current, start: 'top 62%', end: 'bottom 62%', scrub: true } });
    items.forEach((el) => ScrollTrigger.create({ trigger: el, start: 'top 62%', onEnter: () => el.classList.add(s.hit), onLeaveBack: () => el.classList.remove(s.hit) }));
  }, { scope: box });
  return (
    <section className="band light" aria-labelledby="frise-titre">
      <div className={`in-w ${s.friseGrid}`}>
        <div className={s.friseHead}>
          <SplitTitle id="frise-titre">Depuis 2021</SplitTitle>
          <Reveal as="p" className="lead">Les étapes connues de notre histoire, de la création à aujourd’hui.</Reveal>
        </div>
        <ol ref={box} className={s.frise}>
          <span className={s.rail} aria-hidden="true"><span className={s.fill} /></span>
          {FRISE.map((e) => (
            <li key={e.date} className={s.event}>
              <time>{e.date}</time>
              <p>{e.texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Grille() {
  const [cat, setCat] = useState('Tous');
  const grid = useRef(null);
  const state = useRef(null);
  const list = PROJETS.filter((p) => cat === 'Tous' || p.categorie === cat);
  const n = list.length;
  // Mise en page de l'annexe : certaines cartes en grand selon le nombre affiché.
  const xl = (i) => n < 3 || (n === 7 && (i < 2 || i > 4)) || n === 4;

  const choose = (c) => {
    if (!prefersReducedMotion()) state.current = Flip.getState(grid.current.children);
    setCat(c);
  };
  useLayoutEffect(() => {
    if (!state.current) return;
    Flip.from(state.current, {
      targets: grid.current.children,
      duration: 0.7,
      ease: 'idex',
      scale: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'idex' }),
    });
    state.current = null;
  }, [cat]);

  return (
    <section className="band light" aria-labelledby="grille-titre">
      <div className="in-w">
        <SplitTitle id="grille-titre" className={s.gridTitle}>Toutes les réalisations</SplitTitle>
        <Tabs className={s.tabs} label="Filtrer les réalisations" options={CATEGORIES} value={cat} onChange={choose} />
        <p className="sr-only" aria-live="polite">{`${n} réalisation${n > 1 ? 's' : ''} affichée${n > 1 ? 's' : ''}`}</p>
        <div ref={grid} className={s.pj}>
          {list.map((p, i) => <Carte key={p.slug} p={p} xl={xl(i)} />)}
        </div>
      </div>
    </section>
  );
}

function Carte({ p, xl }) {
  const art = useRef(null);
  return (
    <article className={xl ? s.xl : ''} data-flip-id={p.slug}>
      <ProjetLink projet={p} artRef={art} className={s.card}>
        <div ref={art} className={s.im} style={{ background: p.couleur }}><ProjectArt slug={p.slug} /></div>
        <h3>{p.client}</h3>
        <p>{p.description}</p>
        <small>{p.repere}</small>
      </ProjetLink>
    </article>
  );
}

function Temoignages() {
  const [i, setI] = useState(0);
  const quote = useRef(null);
  const go = (d) => {
    const next = (i + d + TEMOIGNAGES.length) % TEMOIGNAGES.length;
    if (prefersReducedMotion()) { setI(next); return; }
    gsap.to(quote.current, { opacity: 0, y: d * -24, duration: 0.3, ease: 'power2.in', onComplete: () => {
      setI(next);
      gsap.fromTo(quote.current, { opacity: 0, y: d * 24 }, { opacity: 1, y: 0, duration: 0.6, ease: 'idex' });
    } });
  };
  const t = TEMOIGNAGES[i];
  return (
    <section className={`band bg-deep ${s.quo}`} aria-labelledby="temoignages-titre" aria-roledescription="carrousel">
      <div className="in-w">
        <div className={s.quoHead}>
          <SplitTitle id="temoignages-titre">Ce que disent nos clients</SplitTitle>
          <div className="row">
            <Button variant="line" aria-label="Témoignage précédent" onClick={() => go(-1)}><Arrow style={{ rotate: '180deg' }} /></Button>
            <Button variant="line" aria-label="Témoignage suivant" onClick={() => go(1)}><Arrow /></Button>
          </div>
        </div>
        <figure ref={quote} className={s.quote} aria-live="polite">
          <blockquote>{t.texte}</blockquote>
          <figcaption><b>{t.client}</b> · {t.role} <span className="sr-only">{`, témoignage ${i + 1} sur ${TEMOIGNAGES.length}`}</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
