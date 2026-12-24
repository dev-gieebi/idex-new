import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import Seo from '../components/layout/Seo';
import SplitTitle from '../components/motion/SplitTitle';
import Reveal from '../components/motion/Reveal';
import NameOpening from '../components/scenes/NameOpening';
import SharedTimeScene from '../components/scenes/SharedTimeScene';
import LibrevilleScene from '../components/scenes/LibrevilleScene';
import OfficeStatus from '../components/ui/OfficeStatus';
import { EngagementIcon } from '../components/ui/Icons';
import { APROPOS, ENGAGEMENTS, ENTREPRISE } from '../data/entreprise';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import s from './APropos.module.css';

const FONDS = ['bg-lime', 'bg-deep', 'bg-mist', 'bg-ink2', 'bg-lime', 'bg-deep'];

export default function APropos() {
  return (
    <>
      <Seo path="/a-propos" />
      <NameOpening phrase={APROPOS.phrase} />

      <section className="band light" aria-labelledby="temps">
        <div className={`in-w ${s.two}`}>
          <div>
            <SplitTitle id="temps">{APROPOS.tempsTitre}</SplitTitle>
            {APROPOS.temps.map((p, i) => <Reveal as="p" key={i} className={`lead ${s.p}`} d={i}>{p}</Reveal>)}
            <Reveal as="p" className={`lead ${s.p}`} d={2}>{APROPOS.doublon}</Reveal>
          </div>
          <Reveal className={s.sceneBox} d={1}>
            <SharedTimeScene />
            <p className={s.note}>Semaine donnée à titre d’exemple.</p>
          </Reveal>
        </div>
      </section>

      <MissionVision />
      <Engagements />

      <section className="band" aria-labelledby="intervenants">
        <div className="in-w">
          <SplitTitle id="intervenants">{APROPOS.intervenantsTitre}</SplitTitle>
          <dl className={s.team}>
            {APROPOS.intervenants.map((x, i) => (
              <Reveal key={x.valeur} d={i} className={s.stat}>
                <dt>{x.libelle}</dt>
                <dd>{x.valeur}</dd>
                <span className={s.bar} aria-hidden="true"><i /></span>
              </Reveal>
            ))}
          </dl>
          <Reveal as="p" className="lead">{APROPOS.intervenantsNote}</Reveal>
        </div>
      </section>

      <section className="band mist" aria-labelledby="libreville">
        <div className="in-w">
          <div className={s.lbvHead}>
            <SplitTitle id="libreville">{APROPOS.librevilleTitre}</SplitTitle>
            <Reveal className={s.lbvInfo}>
              <p>{ENTREPRISE.adressePostale}</p>
              <p>{ENTREPRISE.horaires.texte}</p>
              <OfficeStatus />
            </Reveal>
          </div>
          <Reveal><LibrevilleScene /></Reveal>
        </div>
      </section>
    </>
  );
}

function MissionVision() {
  const [active, setActive] = useState(null);
  return (
    <section className={`${s.mv} ${active ? s[active] : ''}`} onPointerLeave={() => setActive(null)}>
      <div className={`${s.half} ${s.mission}`} onPointerEnter={() => setActive('m')} onFocus={() => setActive('m')}>
        <div className={s.halfIn}>
          <SplitTitle>{APROPOS.mission.titre}</SplitTitle>
          <Reveal as="p">{APROPOS.mission.texte}</Reveal>
        </div>
      </div>
      <div className={`${s.half} ${s.vision}`} onPointerEnter={() => setActive('v')} onFocus={() => setActive('v')}>
        <div className={s.halfIn}>
          <SplitTitle>{APROPOS.vision.titre}</SplitTitle>
          <Reveal as="p">{APROPOS.vision.texte}</Reveal>
        </div>
      </div>
    </section>
  );
}

function Engagements() {
  const box = useRef(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const cards = gsap.utils.toArray(`.${s.card}`);
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.to(card, {
        scale: 0.92, opacity: 0.55, ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
      });
    });
  }, { scope: box });
  return (
    <section className="band light" aria-labelledby="engagements" ref={box}>
      <div className="in-w">
        <SplitTitle id="engagements" className={s.engTitle}>{APROPOS.engagementsTitre}</SplitTitle>
        <ul className={s.stack}>
          {ENGAGEMENTS.map((e, i) => (
            <li key={e.id} className={s.card} style={{ '--i': i }}>
              <Reveal className={`${s.cardIn} ${FONDS[i]}`}>
                <EngagementIcon id={e.id} className={s.icon} />
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
