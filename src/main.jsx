import { StrictMode, startTransition } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import '@fontsource-variable/archivo/wdth.css';
import './styles/tokens.css';
import './styles/global.css';
import App from './App';
import { preloadRoute } from './routes';

document.documentElement.classList.add('js');

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Pages pré-rendues : on charge d'abord le code de la page pour hydrater sans clignotement.
preloadRoute(window.location.pathname).finally(() => {
  // Hydratation interruptible : le navigateur reste réactif pendant qu'elle se fait.
  if (root.hasChildNodes()) startTransition(() => { hydrateRoot(root, app); });
  else createRoot(root).render(app);
});
