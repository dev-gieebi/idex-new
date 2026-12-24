// Contenu réel : section 12 du cahier des charges et code validé en annexe.
// Ne rien ajouter qui n'ait été confirmé par IDEX.

const NB = ' ';

export const ENTREPRISE = {
  nom: 'IDEX SARL',
  nomLong: 'Idée Exceptionnelle',
  creation: '2021-05-06',
  creationTexte: `6${NB}mai 2021`,
  ville: 'Libreville',
  pays: 'Gabon',
  telephone: `+241${NB}62${NB}89${NB}57${NB}66`,
  telephoneLien: '+24162895766',
  email: 'contact@idex.ga',
  adressePostale: `B.P.${NB}9232, Libreville, Gabon`,
  // TODO(IDEX) : adresse physique des bureaux.
  adressePhysique: null,
  // TODO(IDEX) : confirmer le nom de domaine définitif du site (déduit de l'adresse e-mail).
  siteUrl: 'https://idex.ga',
  horaires: {
    texte: `Du lundi au vendredi, de 8${NB}h à 16${NB}h`,
    court: `Lundi à vendredi, 8${NB}h à 16${NB}h`,
    jours: [1, 2, 3, 4, 5],
    debut: 8,
    fin: 16,
    urgences: `Assistance 24h/24 et 7j/7${NB}pour les urgences`,
    ouvert: `Bureau ouvert jusqu’à 16${NB}h`,
    ferme: 'Bureau fermé, urgences assurées',
  },
  reseaux: [
    { nom: 'Facebook', url: 'https://facebook.com/idexsarl' },
    // TODO(IDEX) : confirmer le compte TikTok exact (deux adresses différentes sur le site actuel).
    { nom: 'TikTok', url: 'https://tiktok.com/@idexsarl' },
  ],
  piedDePage: 'Votre partenaire en solutions informatiques à Libreville.',
};

export const NAVIGATION = [
  { to: '/', label: 'Accueil' },
  { to: '/services', label: 'Services' },
  { to: '/realisations', label: 'Réalisations' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
];

export const LEGAL_NAV = [
  { to: '/mentions-legales', label: 'Mentions légales' },
  { to: '/confidentialite', label: 'Confidentialité' },
];

// ---------- Accueil (annexe, à l'identique) ----------
export const ACCUEIL = {
  titre: 'Votre informatique, prise en charge.',
  chapo: 'Infogérance, développement, sécurité et matériel pour les entreprises du secteur public et privé au Gabon.',
  boutonPrincipal: 'Demander un diagnostic gratuit',
  boutonSecondaire: 'Voir les 16 services',
  boutonPole0: 'Les 7 services d’infogérance',
  bandeau: ['Infogérance', 'Applications métier', 'Sites web', 'Vidéosurveillance', 'Contrôle d’accès', 'Réseaux', 'Virtualisation', 'Impression'],
  phrase: 'Un informaticien dédié à votre entreprise, sans la charge d’un salarié à temps plein.',
  principeTitre: 'Le principe du temps partagé',
  principe: 'IDEX vous dédie un infogérant, votre responsable informatique. Après un diagnostic de vos besoins, il intervient chez vous d’une demi-journée à quatre jours par semaine. Un doublon prend le relais pendant ses absences.',
  presenceLabel: 'Présence de votre infogérant',
  presenceNote: 'Répartition donnée à titre d’exemple.',
  presenceBouton: 'Demander cette formule',
  methodeTitre: 'Du diagnostic à la livraison',
  methodeChapo: 'Quatre étapes, un interlocuteur unique et des points réguliers.',
  refsTitre: 'Ils nous confient leur informatique',
  refsBouton: 'Toutes les réalisations',
  temoignagesTitre: 'Ce que disent nos clients',
};

// Chiffres annoncés par IDEX. TODO(IDEX) : confirmation des chiffres.
export const CHIFFRES = [
  { n: '150', unite: '+', libelle: 'projets livrés' },
  { n: '50', unite: '+', libelle: 'clients accompagnés' },
  { n: '2', unite: ' h', libelle: 'de délai de réponse en moyenne', avant: '< ' },
  { n: '2021', unite: '', libelle: 'année de création' },
];

// TODO(IDEX) : confirmer les témoignages (repris mot pour mot du code validé).
export const TEMOIGNAGES = [
  { client: 'AGPS', role: 'Direction', texte: '« IDEX nous accompagne depuis 2022 avec un professionnalisme remarquable. Leur réactivité et leur expertise nous permettent de nous concentrer sur notre cœur de métier. »' },
  { client: 'Tivoli / Rivoli', role: 'Gérant', texte: '« Premiers à faire confiance à IDEX en 2021, nous n’avons jamais regretté ce choix. Un partenaire fiable et compétent. »' },
  { client: 'OBI Auto', role: 'Directeur', texte: '« L’application développée par IDEX est utilisée quotidiennement depuis plus de 3 ans. Un outil indispensable pour notre activité. »' },
];

export const GARANTIES = [
  { id: 'delais', titre: 'Délais respectés', texte: 'Dates de livraison inscrites au contrat, avec pénalités en cas de retard.' },
  { id: 'garantie', titre: 'Garantie 12 mois', texte: 'Bugs et dysfonctionnements corrigés gratuitement pendant un an.' },
  { id: 'revisions', titre: 'Révisions incluses', texte: 'Chaque livrable est repris jusqu’à votre entière satisfaction.' },
  { id: 'confidentialite', titre: 'Confidentialité', texte: 'Vos données et vos informations sont traitées avec discrétion.' },
];

export const ENGAGEMENTS = [
  { id: 'confidentialite', titre: 'Confidentialité', texte: 'Vos données et informations sont traitées avec la plus grande discrétion.' },
  { id: 'conseil', titre: 'Conseil et expertise', texte: 'Un accompagnement personnalisé, fondé sur notre savoir-faire technique.' },
  { id: 'ecoute', titre: 'Écoute', texte: 'Nous prenons le temps de comprendre vos besoins.' },
  { id: 'reactivite', titre: 'Réactivité', texte: 'Une équipe disponible qui répond rapidement.' },
  { id: 'souplesse', titre: 'Souplesse', texte: 'Des solutions adaptées à votre budget et à vos contraintes.' },
  { id: 'professionnalisme', titre: 'Professionnalisme', texte: 'Un travail rigoureux pour chaque mission confiée.' },
];

export const CTA = { titre: 'Lancez votre projet avec nous', bouton: 'Nous contacter' };

// ---------- À propos (textes de l'annexe) ----------
export const APROPOS = {
  phrase: `Une société de services informatiques créée à Libreville le 6${NB}mai 2021.`,
  tempsTitre: 'Des informaticiens en temps partagé pour les PME et PMI',
  temps: [
    'Systèmes d’information, développement, réseaux et télécommunications : IDEX répond aux besoins des entreprises du secteur public et privé au Gabon.',
    'Notre infogérant devient votre responsable informatique. Il connaît votre parc, vos équipes et vos priorités, et il est présent selon le rythme que vous choisissez.',
  ],
  doublon: 'Un doublon supplée aux absences du titulaire de votre dossier.',
  mission: { titre: 'Notre mission', texte: 'Donner aux PME et PMI une expertise informatique de qualité, avec des informaticiens qualifiés en temps partagé, sans la charge salariale d’un temps plein.' },
  vision: { titre: 'Notre vision', texte: 'Devenir le partenaire informatique de référence au Gabon et en Afrique centrale, reconnu pour son expertise, sa réactivité et la satisfaction de ses clients.' },
  engagementsTitre: 'Nos engagements',
  intervenantsTitre: 'Nos intervenants',
  intervenants: [
    { valeur: 'Bac +2 à +5', libelle: 'de formation, techniciens supérieurs diplômés', barre: 1 },
    { valeur: '2 à 10 ans', libelle: 'd’expérience', barre: 1 },
    { valeur: '3 mois', libelle: 'de période probatoire pour valider votre collaborateur', barre: 1 },
  ],
  intervenantsNote: 'Nos clients sont proches les uns des autres, ce qui permet à nos intervenants de se déplacer vite. Un doublon supplée aux absences du titulaire de votre dossier.',
  librevilleTitre: 'Basés à Libreville',
};

// ---------- Contact ----------
export const CONTACT = {
  titre: 'Parlons de votre besoin',
  chapo: 'Une panne, un projet, une question ? Le premier diagnostic est gratuit.',
  faq: [
    ['Le diagnostic est-il payant ?', 'Non, l’analyse des besoins est gratuite.'],
    ['Combien de temps l’infogérant est-il présent ?', 'D’une demi-journée à quatre jours par semaine.'],
    ['Que se passe-t-il s’il est absent ?', 'Un doublon prend le relais.'],
    ['Y a-t-il une garantie ?', 'Oui, 12 mois de corrections gratuites après livraison.'],
  ].map(([q, r]) => [q.replace(' ?', `${NB}?`), r]),
  urgences: [
    { id: 'bloquant', label: 'C’est bloquant' },
    { id: 'mois', label: 'Ce mois-ci' },
    { id: 'renseigne', label: 'Je me renseigne' },
  ],
};

/** Texte de présence pour n demi-journées (1 à 8), comme dans l'annexe. */
export function presenceTexte(n) {
  if (n === 1) return 'Une demi-journée';
  if (n % 2) return `${n >> 1} jour${n > 3 ? 's' : ''} et demi`;
  return `${n / 2} jour${n > 2 ? 's' : ''}`;
}
