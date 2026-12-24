import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { gsap } from '../lib/gsap';
import Seo from '../components/layout/Seo';
import SplitTitle from '../components/motion/SplitTitle';
import Reveal from '../components/motion/Reveal';
import Ticket from '../components/scenes/Ticket';
import Button, { Arrow } from '../components/ui/Button';
import Field from '../components/ui/Field';
import WeekPicker from '../components/ui/WeekPicker';
import OfficeStatus from '../components/ui/OfficeStatus';
import Accordion, { AccordionItem } from '../components/ui/Accordion';
import { Copy } from '../components/ui/Icons';
import { CONTACT, ENTREPRISE, presenceTexte } from '../data/entreprise';
import { POLES, getService } from '../data/services';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import s from './Contact.module.css';

const POLE_IDS = POLES.map((p) => p.id);
const URG_IDS = CONTACT.urgences.map((u) => u.id);

const schema = z.object({
  pole: z.enum(POLE_IDS, { message: 'Choisissez le domaine de votre besoin.' }),
  sujet: z.string().max(120).optional(),
  besoin: z.string().trim().min(10, 'Décrivez votre besoin en quelques mots (10 caractères au moins).').max(4000, 'Votre message est trop long (4 000 caractères au plus).'),
  urgence: z.enum(URG_IDS, { message: 'Indiquez votre rythme.' }),
  jours: z.number().int().min(1).max(8),
  nom: z.string().trim().min(2, 'Indiquez votre nom.').max(120),
  entreprise: z.string().trim().max(160).optional(),
  email: z.string().trim().email('Cette adresse e-mail ne semble pas valide.').max(160),
  telephone: z.string().trim().max(30).regex(/^[+()\d\s.-]*$/, 'Utilisez uniquement des chiffres, espaces et le signe +.').optional(),
  site: z.string().max(0).optional(), // champ piège, laissé vide par les humains
});

const STEPS = [
  { titre: 'Votre besoin', champs: ['pole', 'besoin'] },
  { titre: 'Votre rythme', champs: ['urgence', 'jours'] },
  { titre: 'Vous', champs: ['nom', 'entreprise', 'email', 'telephone'] },
];

function initial(params) {
  const service = getService(params.get('service') || '');
  const pole = service?.pole || (POLE_IDS.includes(params.get('pole')) ? params.get('pole') : undefined);
  const jours = Number(params.get('jours'));
  const urgence = URG_IDS.includes(params.get('urgence')) ? params.get('urgence') : undefined;
  return {
    pole, sujet: service?.nom || '', besoin: '', urgence,
    jours: jours >= 1 && jours <= 8 ? jours : 4,
    nom: '', entreprise: '', email: '', telephone: '', site: '',
  };
}

export default function Contact() {
  const [params] = useSearchParams();
  // Les paramètres d'URL ne sont lus qu'après le montage : le HTML pré-rendu reste identique.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const defaults = useMemo(() => initial(mounted ? params : new URLSearchParams()), [params, mounted]);
  return (
    <>
      <Seo path="/contact" />
      <section className={s.hero}>
        <div className="in-w">
          <SplitTitle as="h1" auto>{CONTACT.titre}</SplitTitle>
          <Reveal as="p" className="lead" d={4} auto>{CONTACT.chapo}</Reveal>
        </div>
      </section>
      <Demande key={mounted ? params.toString() : 'ssr'} defaults={defaults} />
      <Coordonnees />
      <section className="band light" aria-labelledby="faq">
        <div className={`in-w ${s.faqGrid}`}>
          <SplitTitle id="faq">Questions fréquentes</SplitTitle>
          <Accordion>
            {CONTACT.faq.map(([q, r]) => (
              <AccordionItem key={q} title={q}>
                <p>{r}</p>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}

function Demande({ defaults }) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState({ state: 'idle' });
  const ticket = useRef(null);
  const stamp = useRef(null);
  const formTop = useRef(null);
  const { register, control, handleSubmit, trigger, watch, setFocus, getFieldState, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: defaults,
    // Pas de validation à la sortie d'un champ (le message ferait bouger les boutons au moment du clic) :
    // on valide à « Continuer », puis chaque champ en erreur se revalide pendant la saisie.
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
  useEffect(() => {
    const sub = watch((_, { name }) => { if (name && getFieldState(name).invalid) trigger(name); });
    return () => sub.unsubscribe();
  }, [watch, trigger, getFieldState]);
  const v = watch();
  const urgLabel = CONTACT.urgences.find((u) => u.id === v.urgence)?.label;
  const poleNom = POLES.find((p) => p.id === v.pole)?.nom;

  const next = async () => {
    const ok = await trigger(STEPS[step].champs);
    if (!ok) return;
    setStep((n) => n + 1);
    requestAnimationFrame(() => formTop.current?.focus());
  };
  const back = () => { setStep((n) => n - 1); requestAnimationFrame(() => formTop.current?.focus()); };

  const onError = (errs) => {
    const first = STEPS.findIndex((st) => st.champs.some((c) => errs[c]));
    if (first >= 0 && first !== step) setStep(first);
    const field = STEPS[first]?.champs.find((c) => errs[c]);
    if (field) setTimeout(() => setFocus(field), 50);
  };

  const onSubmit = async (data) => {
    setStatus({ state: 'sending' });
    let res;
    try {
      const r = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, presence: data.pole === 'infogerance' ? presenceTexte(data.jours) : '' }),
      });
      res = await r.json().catch(() => ({ ok: false }));
      if (!r.ok || !res.ok) throw new Error(res?.error || 'Le serveur n’a pas pu envoyer votre message.');
    } catch (e) {
      setStatus({ state: 'error', message: e.message && !/fetch|JSON|network/i.test(e.message) ? e.message : 'Le message n’a pas pu être envoyé (connexion ou serveur indisponible).' });
      return;
    }
    // Confirmation du serveur reçue : le ticket est tamponné « Reçu » puis s'envole.
    setStatus({ state: 'stamping', reference: res.reference });
    const done = () => setStatus({ state: 'sent', reference: res.reference });
    if (prefersReducedMotion()) { done(); return; }
    gsap.timeline({ onComplete: done })
      .to(stamp.current, { opacity: 1, scale: 1, rotation: -12, duration: 0.45, ease: 'back.out(2.2)' })
      .to(ticket.current, { x: -6, duration: 0.06, repeat: 3, yoyo: true }, '<0.3')
      .to(ticket.current, { y: () => -window.innerHeight * 1.2, rotation: 8, opacity: 0.2, duration: 1, ease: 'power3.in' }, '+=0.6');
  };

  if (status.state === 'sent') {
    return (
      <section className="band mist" aria-live="polite">
        <div className={`in-w ${s.sent}`}>
          <h2 tabIndex={-1} ref={(el) => el?.focus()}>Votre demande est bien arrivée.</h2>
          <p className="lead">Nous vous répondons rapidement, en moyenne en moins de 2 h pendant les heures d’ouverture. {status.reference ? `Votre référence : ${status.reference}.` : ''}</p>
          <p className="lead">Pour une urgence, appelez le <a href={`tel:${ENTREPRISE.telephoneLien}`}>{ENTREPRISE.telephone}</a>.</p>
        </div>
      </section>
    );
  }

  return (
    <section className={`band mist ${s.demande}`} aria-labelledby="demande-titre">
      <div className={`in-w ${s.grid}`}>
        <form className={s.form} onSubmit={handleSubmit(onSubmit, onError)} noValidate>
          <div ref={formTop} tabIndex={-1} className={s.stepHead}>
            <h2 id="demande-titre" className="h3">{STEPS[step].titre}</h2>
            <p className={s.stepN}>Étape {step + 1} sur {STEPS.length}</p>
            <div className={s.prog} aria-hidden="true"><i style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }} /></div>
          </div>

          <div hidden={step !== 0} className={s.step}>
            <fieldset className={s.tilesSet} aria-describedby={errors.pole ? 'err-pole' : undefined}>
              <legend>Quel domaine ?</legend>
              <div className={s.tiles}>
                {POLES.map((p) => (
                  <label key={p.id} className={s.tile}>
                    <input type="radio" value={p.id} {...register('pole')} />
                    <span><b>{p.nom}</b><small>{p.description}</small></span>
                  </label>
                ))}
              </div>
              {errors.pole ? <p id="err-pole" className={s.err} role="alert">{errors.pole.message}</p> : null}
            </fieldset>
            {v.sujet ? <p className={s.sujet}>Sujet : <b>{v.sujet}</b></p> : null}
            <Field as="textarea" label="Décrivez votre besoin" error={errors.besoin?.message} placeholder="Par exemple : nos postes sont lents, nous voulons un site vitrine…" {...register('besoin')} />
          </div>

          <div hidden={step !== 1} className={s.step}>
            <fieldset className={s.tilesSet}>
              <legend>Quel rythme ?</legend>
              <div className={`${s.tiles} ${s.tiles3}`}>
                {CONTACT.urgences.map((u) => (
                  <label key={u.id} className={s.tile}>
                    <input type="radio" value={u.id} {...register('urgence')} />
                    <span><b>{u.label}</b></span>
                  </label>
                ))}
              </div>
              {errors.urgence ? <p className={s.err} role="alert">{errors.urgence.message}</p> : null}
            </fieldset>
            {v.pole === 'infogerance' ? (
              <Controller
                control={control}
                name="jours"
                render={({ field }) => (
                  <WeekPicker value={field.value} onChange={field.onChange} label="Présence souhaitée de votre infogérant" note="Répartition donnée à titre d’exemple." />
                )}
              />
            ) : null}
          </div>

          <div hidden={step !== 2} className={`${s.step} ${s.vous}`}>
            <Field label="Nom complet" autoComplete="name" error={errors.nom?.message} {...register('nom')} />
            <Field label="Entreprise" optional autoComplete="organization" error={errors.entreprise?.message} {...register('entreprise')} />
            <Field label="E-mail" type="email" autoComplete="email" inputMode="email" error={errors.email?.message} {...register('email')} />
            <Field label="Téléphone" optional type="tel" autoComplete="tel" inputMode="tel" error={errors.telephone?.message} {...register('telephone')} />
            <div className={s.trap} aria-hidden="true">
              <label>Ne pas remplir<input tabIndex={-1} autoComplete="off" {...register('site')} /></label>
            </div>
            <p className={s.privacy}>Vos informations servent uniquement à répondre à votre demande. <Link to="/confidentialite">Confidentialité</Link></p>
          </div>

          {status.state === 'error' ? (
            <div className={s.fail} role="alert">
              <p><b>{status.message}</b> Votre saisie est conservée : vous pouvez réessayer, ou nous appeler directement.</p>
              <p className={s.failTel}><a href={`tel:${ENTREPRISE.telephoneLien}`}>{ENTREPRISE.telephone}</a> · <a href={`mailto:${ENTREPRISE.email}`}>{ENTREPRISE.email}</a></p>
            </div>
          ) : null}

          <div className={s.nav}>
            {step > 0 ? <Button variant="line" onClick={back} magnetic={false}><Arrow style={{ rotate: '180deg' }} />Retour</Button> : null}
            {step < STEPS.length - 1
              ? <Button onClick={next} arrow>Continuer</Button>
              : <Button type="submit" arrow disabled={isSubmitting || status.state === 'sending' || status.state === 'stamping'}>{status.state === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande'}</Button>}
          </div>
        </form>
        <div className={s.ticketCol}>
          <Ticket
            ref={ticket}
            stampRef={stamp}
            reference={status.reference}
            data={{
              pole: poleNom, sujet: v.sujet, besoin: v.besoin?.trim(), urgence: urgLabel,
              presence: v.pole === 'infogerance' ? `${presenceTexte(v.jours)} par semaine` : '',
              nom: v.nom, entreprise: v.entreprise, email: v.email, telephone: v.telephone,
            }}
          />
        </div>
      </div>
      <noscript><p className={s.nojs}>Le formulaire nécessite JavaScript. Écrivez-nous à {ENTREPRISE.email} ou appelez le {ENTREPRISE.telephone}.</p></noscript>
    </section>
  );
}

function CopyButton({ text, label, done }) {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 2400); } catch { setOk(false); }
  };
  return (
    <button type="button" className={s.copy} onClick={copy}>
      <Copy />{ok ? done : label}
      <span className="sr-only" aria-live="polite">{ok ? done : ''}</span>
    </button>
  );
}

function Coordonnees() {
  return (
    <section className="band bg-lime" aria-labelledby="coord">
      <div className="in-w">
        <h2 id="coord" className="sr-only">Coordonnées</h2>
        <div className={s.coord}>
          <Reveal className={s.big}>
            <a href={`tel:${ENTREPRISE.telephoneLien}`}>{ENTREPRISE.telephone}</a>
            <CopyButton text={ENTREPRISE.telephone.replace(/ /g, ' ')} label="Copier le numéro" done="Numéro copié" />
          </Reveal>
          <Reveal className={s.big} d={1}>
            <a href={`mailto:${ENTREPRISE.email}`}>{ENTREPRISE.email}</a>
            <CopyButton text={ENTREPRISE.email} label="Copier l’adresse" done="Adresse copiée" />
          </Reveal>
        </div>
        <Reveal as="dl" className={s.infos} d={2}>
          <div><dt>Adresse</dt><dd>{ENTREPRISE.adressePostale}</dd></div>
          <div><dt>Horaires du bureau</dt><dd>{ENTREPRISE.horaires.court}</dd></div>
          <div><dt>Urgences</dt><dd>{ENTREPRISE.horaires.urgences}</dd></div>
          <div><dt>En ce moment</dt><dd><OfficeStatus /></dd></div>
        </Reveal>
      </div>
    </section>
  );
}
