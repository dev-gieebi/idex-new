import { matchRoutes } from 'react-router';
import { lazyPage } from './lib/lazy';
import Accueil from './pages/Accueil';

const Services = lazyPage(() => import('./pages/Services'));
const ServiceDetail = lazyPage(() => import('./pages/ServiceDetail'));
const Realisations = lazyPage(() => import('./pages/Realisations'));
const ProjetDetail = lazyPage(() => import('./pages/ProjetDetail'));
const APropos = lazyPage(() => import('./pages/APropos'));
const Contact = lazyPage(() => import('./pages/Contact'));
const MentionsLegales = lazyPage(() => import('./pages/MentionsLegales'));
const Confidentialite = lazyPage(() => import('./pages/Confidentialite'));
const NotFound = lazyPage(() => import('./pages/NotFound'));

const TABLE = [
  ['/', Accueil],
  ['/services', Services],
  ['/services/:slug', ServiceDetail],
  ['/realisations', Realisations],
  ['/realisations/:slug', ProjetDetail],
  ['/a-propos', APropos],
  ['/contact', Contact],
  ['/mentions-legales', MentionsLegales],
  ['/confidentialite', Confidentialite],
  ['*', NotFound],
];

export const routes = TABLE.map(([path, Page]) => ({ path, element: <Page />, Page }));

/** Pages sans bande d'appel. */
export const SANS_CTA = ['/contact'];

export const preloadAll = () => Promise.all(routes.map((r) => r.Page.preload?.().catch(() => {})));

export function preloadRoute(pathname) {
  const match = matchRoutes(routes, pathname)?.at(-1);
  return match?.route.Page.preload?.() ?? Promise.resolve();
}
