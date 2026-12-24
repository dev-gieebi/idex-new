export const POLES = [
  { id: 'infogerance', nom: 'Infogérance et support', description: 'Votre parc suivi, entretenu et dépanné par un responsable dédié, avec une assistance 24h/24 et 7j/7 pour les urgences.' },
  { id: 'developpement', nom: 'Développement et web', description: 'Des outils faits pour votre activité : applications métier, sites vitrines, boutiques en ligne et messagerie professionnelle.' },
  { id: 'securite', nom: 'Sécurité et réseaux', description: 'Vos données et vos locaux protégés, du pare-feu à la caméra, avec un accès aux images à distance.' },
  { id: 'materiel', nom: 'Matériel et communication', description: 'Des équipements adaptés à votre budget, et les supports pour faire connaître votre entreprise.' },
];

const S = [
  [0, 'audit-diagnostic-et-preconisations', 'Audit, diagnostic et préconisations', 'Une analyse complète de votre infrastructure pour repérer les points faibles et décider quoi améliorer.', ['Audit complet', 'Diagnostic précis', 'Recommandations', 'Plan d’action'], 'Rapport détaillé sous 48 h'],
  [0, 'gestion-du-parc-informatique-et-telecom', 'Gestion du parc informatique et télécom', 'Inventaire, suivi, maintenance et évolution de tous vos équipements.', ['Inventaire complet', 'Suivi des équipements', 'Maintenance préventive', 'Gestion télécom'], 'Parc suivi en continu'],
  [0, 'administration-systemes', 'Administration systèmes', 'La gestion de vos serveurs, systèmes d’exploitation et environnements virtualisés.', ['Gestion des serveurs', 'Sauvegardes', 'Mises à jour', 'Supervision'], 'Serveurs supervisés'],
  [0, 'maintenance-logicielle-et-materielle', 'Maintenance logicielle et matérielle', 'De la maintenance préventive et curative pour garder postes et logiciels en état de marche.', ['Maintenance préventive', 'Dépannage rapide', 'Réparation de matériel', 'Mises à jour logicielles'], 'Intervention en moins de 2 h'],
  [0, 'virtualisation-vmware-et-hyper-v', 'Virtualisation VMware et Hyper-V', 'Des environnements virtualisés pour mieux utiliser vos serveurs et en réduire le nombre.', ['VMware', 'Hyper-V', 'Consolidation', 'Haute disponibilité'], 'Ressources mieux utilisées'],
  [0, 'formation-et-assistance-aux-utilisateurs', 'Formation et assistance aux utilisateurs', 'Vos équipes apprennent à se servir de leurs outils et savent qui appeler.', ['Formations sur site', 'Assistance téléphonique', 'Documentation', 'Suivi personnalisé'], 'Sur site et par téléphone'],
  [0, 'conduite-de-projets', 'Conduite de projets', 'Un accompagnement de vos projets informatiques, de la conception à la mise en production.', ['Gestion de projet', 'Planning', 'Suivi', 'Livraison'], 'De la conception à la production'],
  [1, 'developpement-de-solutions-logicielles', 'Développement de solutions logicielles', 'Des logiciels sur mesure qui automatisent vos processus métier.', ['Solutions sur mesure', 'Automatisation', 'Intégration', 'Formation incluse'], 'Formation incluse'],
  [1, 'creation-et-gestion-de-sites-web', 'Création et gestion de sites web', 'Des sites professionnels, et la gestion de vos pages sur les réseaux sociaux.', ['Sites vitrines', 'E-commerce', 'Réseaux sociaux', 'Référencement (SEO)'], 'Vitrine ou e-commerce'],
  [1, 'adresses-mail-professionnelles', 'Adresses mail professionnelles', 'Des adresses à votre nom de domaine, configurées et sécurisées.', ['E-mails personnalisés', 'Configuration', 'Sécurité', 'Support'], 'Configuration en 24 h'],
  [2, 'securite-et-reseaux', 'Sécurité et réseaux', 'Une infrastructure réseau installée et protégée.', ['Pare-feu', 'VPN', 'Antivirus', 'Protection des données'], 'Du câble au pare-feu'],
  [2, 'cameras-et-videosurveillance', 'Caméras et vidéosurveillance', 'Des systèmes professionnels installés et configurés pour surveiller vos locaux.', ['Installation', 'Accès à distance', 'Stockage sécurisé', 'Maintenance incluse'], 'Images en temps réel'],
  [2, 'controle-d-acces', 'Contrôle d’accès', 'Biométrie et badges pour gérer les entrées et sorties de vos locaux.', ['Biométrie', 'Badges', 'Gestion des présences', 'Rapports détaillés'], 'Rapports automatisés'],
  [3, 'fourniture-de-materiel-informatique', 'Fourniture de matériel informatique', 'Du matériel informatique et électronique choisi selon vos besoins et votre budget.', ['Ordinateurs', 'Serveurs', 'Périphériques', 'Accessoires'], 'Garantie constructeur'],
  [3, 'impression-de-tout-genre', 'Impression de tout genre', 'Vos supports imprimés, du bureau au chantier.', ['Cartes de visite', 'Tee-shirts et EPI', 'Flyers', 'Kakemonos'], 'Livraison sous 5 jours'],
  [3, 'affichage-et-audiovisuel', 'Affichage et audiovisuel', 'Des spots, des supports de communication et des écrans d’affichage dynamique.', ['Spots publicitaires', 'Supports de communication', 'Affichage dynamique', 'Vidéos'], 'Créations sur mesure'],
];

export const SERVICES = S.map(([pole, slug, nom, description, points, repere]) => ({
  pole: POLES[pole].id,
  slug,
  nom,
  description,
  points,
  repere,
}));

export const getService = (slug) => SERVICES.find((s) => s.slug === slug);
export const servicesDuPole = (poleId) => SERVICES.filter((s) => s.pole === poleId);
export const getPole = (poleId) => POLES.find((p) => p.id === poleId);

export const METHODE = [
  { titre: 'Diagnostic', texte: 'Analyse gratuite de vos besoins et audit de l’existant.' },
  { titre: 'Proposition', texte: 'Devis détaillé, avec planning et livrables clairs.' },
  { titre: 'Réalisation', texte: 'Travail par étapes, avec des points d’avancement réguliers.' },
  { titre: 'Livraison', texte: 'Formation, documentation et support après la mise en service.' },
];

// Assistant « De quoi avez-vous besoin ? » : situation -> services proposés (selon l'urgence).
export const ASSISTANT = {
  situations: [
    { id: 'panne', label: 'Mon matériel tombe en panne', pole: 'infogerance', services: { bloquant: ['maintenance-logicielle-et-materielle', 'gestion-du-parc-informatique-et-telecom'], mois: ['maintenance-logicielle-et-materielle', 'audit-diagnostic-et-preconisations', 'gestion-du-parc-informatique-et-telecom'], renseigne: ['audit-diagnostic-et-preconisations', 'gestion-du-parc-informatique-et-telecom', 'formation-et-assistance-aux-utilisateurs'] } },
    { id: 'logiciel', label: 'Je veux un site ou un logiciel', pole: 'developpement', services: { bloquant: ['creation-et-gestion-de-sites-web', 'adresses-mail-professionnelles'], mois: ['creation-et-gestion-de-sites-web', 'developpement-de-solutions-logicielles', 'adresses-mail-professionnelles'], renseigne: ['developpement-de-solutions-logicielles', 'creation-et-gestion-de-sites-web', 'conduite-de-projets'] } },
    { id: 'proteger', label: 'Je veux protéger mes locaux ou mes données', pole: 'securite', services: { bloquant: ['securite-et-reseaux', 'administration-systemes'], mois: ['cameras-et-videosurveillance', 'controle-d-acces', 'securite-et-reseaux'], renseigne: ['audit-diagnostic-et-preconisations', 'securite-et-reseaux', 'cameras-et-videosurveillance'] } },
    { id: 'equiper', label: 'Je dois m’équiper ou communiquer', pole: 'materiel', services: { bloquant: ['fourniture-de-materiel-informatique', 'impression-de-tout-genre'], mois: ['fourniture-de-materiel-informatique', 'impression-de-tout-genre', 'affichage-et-audiovisuel'], renseigne: ['fourniture-de-materiel-informatique', 'affichage-et-audiovisuel', 'impression-de-tout-genre'] } },
  ],
  urgences: [
    { id: 'bloquant', label: 'C’est bloquant' },
    { id: 'mois', label: 'Ce mois-ci' },
    { id: 'renseigne', label: 'Je me renseigne' },
  ],
};

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
/** Recherche insensible aux accents et à la casse, comme dans l'annexe. */
export const matchService = (s, q) => !q || norm([s.nom, s.description, ...s.points].join(' ')).includes(norm(q.trim()));
