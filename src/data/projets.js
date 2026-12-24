// Données de la section 12 et descriptions du code validé (constante P de l'annexe).
// `services` ne liste que les prestations citées dans la description.
// TODO(IDEX) : confirmer le rattachement d’AGPS, Tivoli / Rivoli et DSV Immo au service « Gestion du parc informatique et télécom ».
export const CATEGORIES = ['Tous', 'Infogérance', 'Développement', 'Sites web'];

export const PROJETS = [
  { slug: 'agps', client: 'AGPS', nomComplet: 'Africa Global Port Solutions', secteur: 'Maintenance de portiques portuaires', categorie: 'Infogérance', description: 'Gestion informatique multi-sites pour Africa Global Port Solutions, présent au Gabon, au Cameroun, en Côte d’Ivoire et au Togo.', repere: 'Client depuis juillet 2022', couleur: '#8cc53a', services: ['gestion-du-parc-informatique-et-telecom'] },
  { slug: 'tivoli-rivoli', client: 'Tivoli / Rivoli', nomComplet: 'Tivoli / Rivoli', secteur: 'Restauration', categorie: 'Infogérance', description: 'Tout le parc informatique de la chaîne de restaurants. Le premier client à avoir fait confiance à IDEX.', repere: 'Client depuis juin 2021', couleur: '#17351f', services: ['gestion-du-parc-informatique-et-telecom'] },
  { slug: 'obi-auto', client: 'OBI Auto', nomComplet: 'OBI Auto', secteur: 'Pièces détachées automobiles', categorie: 'Développement', description: 'Une application métier conçue pour gérer les pièces détachées, avec sa maintenance.', repere: 'Utilisée depuis plus de 3 ans', couleur: '#dfe9d0', services: ['developpement-de-solutions-logicielles'] },
  { slug: 'gicos-group', client: 'GICOS Group', nomComplet: 'GICOS Group', secteur: 'Travaux publics et immobilier', categorie: 'Sites web', description: 'Un site web, des adresses mail professionnelles et une application dédiée au groupe.', repere: 'Livré en 3 mois', couleur: '#8cc53a', services: ['creation-et-gestion-de-sites-web', 'adresses-mail-professionnelles', 'developpement-de-solutions-logicielles'] },
  { slug: 'dsv-immo', client: 'DSV Immo', nomComplet: 'DSV Immo', secteur: 'Immobilier', categorie: 'Infogérance', description: 'La gestion complète de l’infrastructure informatique de cette entreprise immobilière.', repere: 'Contrat en cours', couleur: '#17351f', services: ['gestion-du-parc-informatique-et-telecom'] },
  { slug: 'adie', client: 'ADIE', nomComplet: 'ADIE', secteur: 'Information environnementale', categorie: 'Infogérance', description: 'L’infogérance de cette institution dédiée au développement de l’information environnementale.', repere: 'Client depuis juin 2021', couleur: '#dfe9d0', services: [] },
  { slug: 'sta-sarl', client: 'STA SARL', nomComplet: 'STA SARL', secteur: 'Maintenance industrielle', categorie: 'Sites web', description: 'Un site vitrine, la messagerie professionnelle, puis l’infogérance et le support.', repere: 'Infogérance depuis décembre 2025', couleur: '#8cc53a', services: ['creation-et-gestion-de-sites-web', 'adresses-mail-professionnelles'] },
];

/** Texte sombre ou clair selon le fond du projet. */
export const fondSombre = (p) => p.couleur === '#17351f';
export const getProjet = (slug) => PROJETS.find((p) => p.slug === slug);
export const projetsDuService = (slug) => PROJETS.filter((p) => p.services.includes(slug));
export const libelleCategorie = (p) => (p.categorie === 'Sites web' ? 'Site web et plus' : p.categorie);

export const FRISE = [
  { date: '6\u00a0mai 2021', texte: 'Création d’IDEX' },
  { date: 'Juin 2021', texte: 'Tivoli / Rivoli, premier client, puis ADIE' },
  { date: 'Juillet 2022', texte: 'AGPS' },
  { date: 'Décembre 2025', texte: 'Infogérance de STA SARL' },
];

export const CARTE = {
  titre: 'Au-delà du Gabon',
  texte: 'AGPS, client d’IDEX, est présent dans quatre pays.',
  pays: ['Gabon', 'Cameroun', 'Côte d’Ivoire', 'Togo'],
};
