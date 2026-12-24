// Pré-rendu : une page HTML complète par adresse, plus 404.html et sitemap.xml.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssr = join(root, 'dist-ssr');
const { render, headHtml, ALL_PATHS, seoFor } = await import(pathToFileURL(join(ssr, 'entry-server.js')).href);
import { readdirSync } from 'node:fs';
const font = readdirSync(join(dist, 'assets')).find((f) => /^archivo-latin-wdth-normal-.*.woff2$/.test(f));
const template = readFileSync(join(dist, 'index.html'), 'utf8')
  .replace('<!--head-->', `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>
    <!--head-->`);

// CSS et JS de la page (chargée à la demande) : ajoutés au <head> pour un premier affichage complet.
const manifest = JSON.parse(readFileSync(join(dist, '.vite', 'manifest.json'), 'utf8'));
const PAGE_FILE = [
  [/^\/$/, 'Accueil'], [/^\/services$/, 'Services'], [/^\/services\/.+/, 'ServiceDetail'],
  [/^\/realisations$/, 'Realisations'], [/^\/realisations\/.+/, 'ProjetDetail'], [/^\/a-propos$/, 'APropos'],
  [/^\/contact$/, 'Contact'], [/^\/mentions-legales$/, 'MentionsLegales'], [/^\/confidentialite$/, 'Confidentialite'], [/.*/, 'NotFound'],
];
const assetsFor = (url) => {
  const name = PAGE_FILE.find(([re]) => re.test(url))[1];
  const key = `src/pages/${name}.jsx`;
  const css = new Set(); const js = new Set(); const seen = new Set();
  const walk = (k) => {
    const e = manifest[k];
    if (!e || seen.has(k) || e.isEntry) return;
    seen.add(k);
    if (e.file.endsWith('.js')) js.add(e.file);
    (e.css || []).forEach((c) => css.add(c));
    (e.imports || []).forEach(walk);
  };
  walk(key);
  return [...[...css].map((c) => `<link rel="stylesheet" href="/${c}">`), ...[...js].map((f) => `<link rel="modulepreload" href="/${f}">`)].join('\n    ');
};

const page = async (url) => template
  .replace('<!--head-->', headHtml(url))
  .replace('</head>', `  ${assetsFor(url)}\n  </head>`)
  .replace('<!--app-->', await render(url));

for (const url of ALL_PATHS) {
  const file = url === '/' ? join(dist, 'index.html') : join(dist, url.slice(1), 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, await page(url));
}
writeFileSync(join(dist, '404.html'), await page('/404'));

const site = seoFor('/').canonical.replace(/\/$/, '');
const today = new Date().toISOString().slice(0, 10);
const urls = ALL_PATHS.map((u) => `  <url><loc>${site}${u === '/' ? '/' : u}</loc><lastmod>${today}</lastmod></url>`).join('\n');
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);

rmSync(ssr, { recursive: true, force: true });
rmSync(join(dist, '.vite'), { recursive: true, force: true });
console.log(`Pré-rendu : ${ALL_PATHS.length} pages + 404.html, sitemap.xml, robots.txt`);
