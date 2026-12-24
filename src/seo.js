import { ENTREPRISE } from './data/entreprise';
import { SERVICES, getService, getPole } from './data/services';
import { PROJETS, getProjet } from './data/projets';

const SITE = ENTREPRISE.siteUrl;
const NOM = ENTREPRISE.nom;

const PAGES = {
  '/': { title: 'IDEX SARL, services informatiques à Libreville', description: 'IDEX SARL, infogérance, développement web et logiciel, sécurité et réseaux, matériel et communication à Libreville, Gabon.' },
  '/services': { title: 'Services informatiques', crumb: 'Services', description: 'Seize services, un seul interlocuteur : infogérance et support, développement et web, sécurité et réseaux, matériel et communication à Libreville.' },
  '/realisations': { title: 'Réalisations', crumb: 'Réalisations', description: 'AGPS, Tivoli / Rivoli, OBI Auto, GICOS Group, DSV Immo, ADIE, STA SARL : des clients suivis dans la durée depuis 2021.' },
  '/a-propos': { title: 'À propos', crumb: 'À propos', description: 'IDEX SARL (Idée Exceptionnelle), société de services informatiques créée à Libreville le 6 mai 2021 : des informaticiens en temps partagé pour les PME et PMI.' },
  '/contact': { title: 'Contact et devis', crumb: 'Contact', description: 'Demandez un diagnostic gratuit ou un devis à IDEX SARL, à Libreville. Téléphone +241 62 89 57 66, contact@idex.ga.' },
  '/mentions-legales': { title: 'Mentions légales', crumb: 'Mentions légales', description: 'Mentions légales du site d’IDEX SARL.' },
  '/confidentialite': { title: 'Confidentialité', crumb: 'Confidentialité', description: 'Comment IDEX SARL traite les informations envoyées par le formulaire de contact.' },
};

const NOT_FOUND = { title: 'Page introuvable', description: 'Cette page n’existe pas ou a changé d’adresse.', noindex: true };

const business = {
  '@type': 'LocalBusiness',
  '@id': `${SITE}/#entreprise`,
  name: NOM,
  alternateName: ENTREPRISE.nomLong,
  url: `${SITE}/`,
  logo: `${SITE}/favicon.svg`,
  image: `${SITE}/og.png`,
  telephone: ENTREPRISE.telephoneLien,
  email: ENTREPRISE.email,
  foundingDate: ENTREPRISE.creation,
  address: { '@type': 'PostalAddress', postOfficeBoxNumber: 'B.P. 9232', addressLocality: 'Libreville', addressCountry: 'GA' },
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '16:00' }],
  sameAs: ENTREPRISE.reseaux.map((r) => r.url),
};

const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Accueil', path: '/' }, ...items].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE}${c.path}` })),
});

/** Balises de la page : titre, description, canonique, robots, données structurées. */
export function seoFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  let page = PAGES[path];
  const ld = [];
  if (page) {
    if (path === '/') ld.push(business);
    else ld.push(crumbs([{ name: page.crumb, path }]));
  } else if (path.startsWith('/services/') && getService(path.slice(10))) {
    const sv = getService(path.slice(10));
    page = { title: `${sv.nom} à Libreville`, description: sv.description };
    ld.push({ '@type': 'Service', name: sv.nom, description: sv.description, serviceType: getPole(sv.pole).nom, provider: { '@id': `${SITE}/#entreprise`, '@type': 'LocalBusiness', name: NOM }, areaServed: { '@type': 'Country', name: 'Gabon' }, url: `${SITE}${path}` });
    ld.push(crumbs([{ name: 'Services', path: '/services' }, { name: sv.nom, path }]));
  } else if (path.startsWith('/realisations/') && getProjet(path.slice(14))) {
    const p = getProjet(path.slice(14));
    page = { title: `${p.client}, ${p.categorie.toLowerCase()}`, description: `${p.client} (${p.secteur}) : ${p.description}` };
    ld.push(crumbs([{ name: 'Réalisations', path: '/realisations' }, { name: p.client, path }]));
  } else {
    page = NOT_FOUND;
  }
  return {
    title: path === '/' ? page.title : `${page.title} · ${NOM}`,
    description: page.description,
    canonical: page.noindex ? null : `${SITE}${path === '/' ? '/' : path}`,
    noindex: Boolean(page.noindex),
    image: `${SITE}/og.png`,
    jsonld: ld.length ? { '@context': 'https://schema.org', '@graph': ld } : null,
  };
}

/** Toutes les adresses à pré-rendre (et du plan de site). */
export const ALL_PATHS = [
  '/', '/services', ...SERVICES.map((s) => `/services/${s.slug}`),
  '/realisations', ...PROJETS.map((p) => `/realisations/${p.slug}`),
  '/a-propos', '/contact', '/mentions-legales', '/confidentialite',
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Balises <head> en HTML (pré-rendu). */
export function headHtml(pathname) {
  const m = seoFor(pathname);
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    m.canonical ? `<link rel="canonical" href="${m.canonical}">` : '',
    m.noindex ? '<meta name="robots" content="noindex">' : '',
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="fr_FR">',
    `<meta property="og:site_name" content="${NOM}">`,
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    m.canonical ? `<meta property="og:url" content="${m.canonical}">` : '',
    `<meta property="og:image" content="${m.image}">`,
    '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    m.jsonld ? `<script type="application/ld+json">${JSON.stringify(m.jsonld).replace(/</g, '\\u003c')}</script>` : '',
  ].filter(Boolean).join('\n    ');
}

/** Nom court de la page, affiché sur le rideau de transition. */
export function pageLabel(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return 'Accueil';
  if (PAGES[path]) return PAGES[path].crumb;
  if (path.startsWith('/services/') && getService(path.slice(10))) return getService(path.slice(10)).nom;
  if (path.startsWith('/realisations/') && getProjet(path.slice(14))) return getProjet(path.slice(14)).client;
  return 'Page introuvable';
}
