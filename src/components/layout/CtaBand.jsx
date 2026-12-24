import { CTA } from '../../data/entreprise';
import { Symbol } from '../brand/Logo';
import SplitTitle from '../motion/SplitTitle';
import Button from '../ui/Button';
import s from './CtaBand.module.css';

/** Bande d'appel de l'annexe : aplat vert vif, symbole iD géant en --lime-2. */
export default function CtaBand() {
  return (
    <section className={`band ${s.cta}`} aria-labelledby="cta-titre">
      <Symbol className={s.mark} />
      <div className={`in-w ${s.in}`}>
        <SplitTitle as="h2" id="cta-titre">{CTA.titre}</SplitTitle>
        <Button to="/contact" variant="ink" arrow className={s.btn}>{CTA.bouton}</Button>
      </div>
    </section>
  );
}
