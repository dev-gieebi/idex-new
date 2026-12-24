import SplitTitle from '../motion/SplitTitle';
import Reveal from '../motion/Reveal';
import s from './PageHero.module.css';

/** Ouverture simple de l'annexe (.ph) : symbole iD tracé, H1 découpé, chapô. */
export default function PageHero({ title, lead, children }) {
  return (
    <section className="ph">
      <svg className={s.big} viewBox="123 88 124 144" aria-hidden="true" focusable="false">
        <ellipse cx="136" cy="102" rx="12.5" ry="13" />
        <path d="M164 89H203C230 101 246 128 246 158C246 200 215 231 176 231H123.5V130H191.5C200 136 205.5 146 205.5 157C205.5 174 192 187.5 175 187.5H164V152H148V203.5H176C201 203.5 220 183 220 158C220 139 210 122 194 115H164Z" />
      </svg>
      <SplitTitle as="h1" auto>{title}</SplitTitle>
      {lead ? <Reveal as="p" className="lead" d={4} auto>{lead}</Reveal> : null}
      {children ? <Reveal d={6} auto>{children}</Reveal> : null}
    </section>
  );
}
