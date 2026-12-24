import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from './App';
import { preloadRoute } from './routes';

export { headHtml, ALL_PATHS, seoFor } from './seo';

/** HTML d'une page, après chargement de son code (pas de Suspense en attente). */
export async function render(url) {
  await preloadRoute(url);
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}
