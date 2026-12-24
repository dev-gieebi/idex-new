import Seo from '../components/layout/Seo';
import SplitTitle from '../components/motion/SplitTitle';
import Reveal from '../components/motion/Reveal';
import ParticleField from '../components/particles/ParticleField';
import { QUATRE_CENT_QUATRE } from '../components/particles/shapes';
import Button from '../components/ui/Button';
import s from './NotFound.module.css';

const SHAPES = [QUATRE_CENT_QUATRE];
// Le nuage « 404 » est centré au-dessus du texte ; la souris le disperse, il se recompose ensuite.
const LAYOUT = ({ A, H, small }) => ({
  px: small ? 3 : Math.max(3, H / 260),
  al: 1,
  sc: small ? Math.min(1.1, A * 1.5) : Math.min(0.95, A * 0.62),
  o: [0, small ? 0.36 : 0.3],
});

export default function NotFound() {
  return (
    <>
      <Seo path="/404" />
      <section className={s.nf}>
        <div className={s.cv}>
          <ParticleField shapes={SHAPES} layout={LAYOUT} reformOnLeave fallback={<p className={s.alt}>404</p>} />
        </div>
        <div className={s.text}>
          <p className="sr-only">Erreur 404.</p>
          <SplitTitle as="h1" auto className={s.h1}>Cette page n’existe pas ou a changé d’adresse.</SplitTitle>
          <Reveal className="row" d={5} auto>
            <Button to="/" arrow>Revenir à l’accueil</Button>
            <Button to="/services" variant="line">Voir les services</Button>
            <Button to="/contact" variant="line">Nous contacter</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
