// Pictogramme propre à chaque service (trait de 2,5 px, aplat vert décalé).
const G = {
  'audit-diagnostic-et-preconisations': ['M26 26a14 14 0 110 1z', 'M22 8a14 14 0 100 28 14 14 0 000-28zM32 32l14 14M16 22h12M22 16v12'],
  'gestion-du-parc-informatique-et-telecom': ['M24 26h24v20H24z', 'M6 8h18v14H6zM30 8h18v14H30zM6 30h18v14H6zM30 30h18v14H30z'],
  'administration-systemes': ['M20 22h28v26H20z', 'M8 6h36v12H8zM8 22h36v12H8zM8 38h36v12H8zM14 12h6M14 28h6M14 44h6'],
  'maintenance-logicielle-et-materielle': ['M26 26h22v22H26z', 'M34 6a10 10 0 00-12 13L6 35l7 7 16-16A10 10 0 0042 14l-6 6-6-2-2-6z'],
  'virtualisation-vmware-et-hyper-v': ['M22 22h28v24H22z', 'M6 8h28v20H6zM14 16h28v20H14zM22 24h28v20H22z'],
  'formation-et-assistance-aux-utilisateurs': ['M24 22h26v24H24z', 'M6 8h40v26H6zM18 34l-6 14M34 34l6 14M14 18h16M14 25h24'],
  'conduite-de-projets': ['M22 24h28v22H22z', 'M10 4v46M10 8h30l-6 8 6 8H10'],
  'developpement-de-solutions-logicielles': ['M24 20h26v26H24z', 'M18 14L6 27l12 13M36 14l12 13-12 13M30 10l-6 34'],
  'creation-et-gestion-de-sites-web': ['M22 22h28v26H22z', 'M6 8h40v34H6zM6 18h40M12 13h2M18 13h2'],
  'adresses-mail-professionnelles': ['M24 24h26v22H24z', 'M6 12h40v28H6zM6 12l20 16 20-16'],
  'securite-et-reseaux': ['M30 14l18 6v12c0 10-8 15-18 18z', 'M26 4l18 6v13c0 10-8 17-18 21C16 40 8 33 8 23V10zM18 23l6 6 11-11'],
  'cameras-et-videosurveillance': ['M22 22h28v20H22z', 'M6 14h30v18H6zM36 18l12-6v22l-12-6M14 32v14h16'],
  'controle-d-acces': ['M24 20h24v28H24z', 'M12 4h28v44H12zM20 14h12M26 26a6 6 0 110 1zM18 40h16'],
  'fourniture-de-materiel-informatique': ['M20 22h30v18H20z', 'M10 10h34v24H10zM4 40h46l-4 6H8z'],
  'impression-de-tout-genre': ['M22 26h28v22H22z', 'M14 4h26v12H14zM6 16h42v20H6zM14 30h26v18H14zM38 24h4'],
  'affichage-et-audiovisuel': ['M22 20h28v24H22z', 'M6 8h42v30H6zM22 46h10M27 38v8M22 16l12 7-12 7z'],
};

export default function ServiceGlyph({ slug, className }) {
  const [a, d] = G[slug] || G['audit-diagnostic-et-preconisations'];
  return (
    <svg className={className} viewBox="0 0 54 54" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={a} fill="var(--lime)" stroke="none" />
      <path d={d} />
    </svg>
  );
}
