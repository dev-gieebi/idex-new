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

const page = async (url) => template
  .replace('<!--head-->', headHtml(url))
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
console.log(`Pré-rendu : ${ALL_PATHS.length} pages + 404.html, sitemap.xml, robots.txt`);
