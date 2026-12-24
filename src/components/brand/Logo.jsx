// Logo redessiné d'après le site actuel (annexe A).
// TODO(IDEX) : remplacer par le logo vectoriel d'origine.
const D_PATH = 'M164 89H203C230 101 246 128 246 158C246 200 215 231 176 231H123.5V130H191.5C200 136 205.5 146 205.5 157C205.5 174 192 187.5 175 187.5H164V152H148V203.5H176C201 203.5 220 183 220 158C220 139 210 122 194 115H164Z';

export function Logo({ className, title }) {
  return (
    <svg className={className} viewBox="123 88 253 144" {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true, focusable: 'false' })}>
      <g fill="#8cc53a">
        <ellipse cx="136" cy="102" rx="12.5" ry="13" />
        <path d={D_PATH} />
        <path d="M352.5 124H375V200H353L336 160Z" />
      </g>
      <path fill="currentColor" d="M253 124H286V139.5H269V153.5H284V169.5H269V183.5H286V200H253ZM294 124H311.5L319.5 143.5L327 124H345L329 160L346 200H328.5L319.5 177L310 200H293L310 160Z" />
      <text transform="translate(369.5 188) rotate(-90)" fontFamily="Archivo,Arial" fontWeight="800" fontSize="17" textLength="53" fill="#0c110e">SARL</text>
    </svg>
  );
}

/** Symbole iD seul (point + D). Décoratif par défaut. */
export function Symbol({ className, fill = 'currentColor', title }) {
  return (
    <svg className={className} viewBox="123 88 124 144" fill={fill} {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true, focusable: 'false' })}>
      <ellipse cx="136" cy="102" rx="12.5" ry="13" />
      <path d={D_PATH} />
    </svg>
  );
}
