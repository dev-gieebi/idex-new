// Icônes dessinées au trait de 2,5 px, avec un aplat vert décalé (style des garanties de l'annexe).
const box = { viewBox: '0 0 54 54', fill: 'none', stroke: 'currentColor', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' };
const A = (p) => <path fill="var(--lime)" stroke="none" {...p} />;

// Les 4 garanties : à l'identique de l'annexe.
const GARANTIES = {
  delais: <><circle fill="var(--lime)" stroke="none" cx="33" cy="33" r="17" /><circle cx="26" cy="26" r="21" /><path d="M26 13v14l9 6" /></>,
  garantie: <><A d="M16 14h34v36H16z" /><path d="M5 8h38v36H5zM5 19h38M15 3v10M33 3v10M17 31l6 6 11-11" /></>,
  revisions: <><A d="M17 15h34v28H17z" /><path d="M5 6h38v28H22l-9 9v-9H5zM14 16h20M14 24h12" /></>,
  confidentialite: <><A d="M32 12l18 6v13c0 10-8 16-18 20-10-4-18-10-18-20V18z" /><path d="M24 4l18 6v13c0 10-8 17-18 21C14 40 6 33 6 23V10zM16 23l6 6 11-11" /></>,
};

export function GarantieIcon({ id, className }) {
  return <svg className={className} {...box} style={{ stroke: 'var(--ink)' }}>{GARANTIES[id]}</svg>;
}

// Les 6 engagements (À propos) : chaque tracé se dessine (pathLength = 1).
const ENGAGEMENTS = {
  confidentialite: { a: 'M30 22h20v26H30z', d: 'M10 24h26v24H10zM15 24v-7a8 8 0 0116 0v7M23 33v6' },
  conseil: { a: 'M30 8a16 16 0 110 32 16 16 0 010-32z', d: 'M22 40h12M24 46h8M28 6a13 13 0 00-8 23c2 2 3 4 3 7h10c0-3 1-5 3-7a13 13 0 00-8-23z' },
  ecoute: { a: 'M26 14h24v22H26z', d: 'M12 22a14 14 0 1128 0c0 9-8 10-8 18a6 6 0 01-11 3M19 22a7 7 0 0114 0' },
  reactivite: { a: 'M20 12h30v30H20z', d: 'M30 4L10 30h14l-4 20 22-28H28z' },
  souplesse: { a: 'M28 26h22v22H28z', d: 'M6 38c10 0 10-22 20-22s10 22 20 22M10 16h8M36 16h8M40 12v8' },
  professionnalisme: { a: 'M26 20h24v28H26z', d: 'M6 18h40v28H6zM18 18v-6h16v6M6 30h40M24 30v4h4v-4' },
};

export function EngagementIcon({ id, className }) {
  const e = ENGAGEMENTS[id];
  return (
    <svg className={className} {...box}>
      <A d={e.a} />
      <path d={e.d} pathLength="1" className="trace" />
    </svg>
  );
}

export const Check = ({ className }) => (
  <svg className={className} viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <circle cx="17" cy="17" r="15" pathLength="1" className="trace" />
    <path d="M10 17.5l4.5 4.5L24 12.5" pathLength="1" className="trace" />
  </svg>
);

export const Copy = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M8 8h12v12H8zM4 16V4h12" /></svg>
);
