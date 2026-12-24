import { lazy } from 'react';

/**
 * lazy() préchargeable. Une fois le module chargé (pendant que le rideau couvre l'écran),
 * la page s'affiche directement, sans repasser par Suspense : le H1 existe dès le changement.
 */
export function lazyPage(loader) {
  let Loaded = null;
  const preload = () => loader().then((m) => { Loaded = m.default; return m; });
  const Lazy = lazy(preload);
  function Page(props) {
    return Loaded ? <Loaded {...props} /> : <Lazy {...props} />;
  }
  Page.preload = preload;
  return Page;
}
