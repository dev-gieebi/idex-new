// Génère src/data/carte.js : carte en points de l'Afrique de l'Ouest et centrale.
// Contours : Natural Earth 1:50m (domaine public), via le paquet world-atlas.
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';

const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/countries-50m.json', import.meta.url)));
const countries = feature(topo, topo.objects.countries).features;

// Gabon, Cameroun, Côte d'Ivoire, Togo (codes ISO 3166-1 numériques).
const LIT = { 266: 'Gabon', 120: 'Cameroun', 384: 'Côte d’Ivoire', 768: 'Togo' };
const BOX = { w: -18, e: 31, s: -13, n: 24 };
const STEP = 0.62;
const W = 980;
const k = W / (BOX.e - BOX.w);
const H = Math.round((BOX.n - BOX.s) * k);
const px = (lon, lat) => [+((lon - BOX.w) * k).toFixed(1), +((BOX.n - lat) * k).toFixed(1)];

const inRing = (x, y, ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]; const [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const inPoly = (x, y, poly) => inRing(x, y, poly[0]) && !poly.slice(1).some((h) => inRing(x, y, h));
const polys = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []);

const near = countries.filter((c) => polys(c.geometry).some((p) => p[0].some(([x, y]) => x > BOX.w - 5 && x < BOX.e + 5 && y > BOX.s - 5 && y < BOX.n + 5)));
const dots = [];
const sums = {};
for (let lat = BOX.n; lat >= BOX.s; lat -= STEP) {
  for (let lon = BOX.w; lon <= BOX.e; lon += STEP) {
    const c = near.find((f) => polys(f.geometry).some((p) => inPoly(lon, lat, p)));
    if (!c) continue;
    const id = Number(c.id);
    const lit = LIT[id] ? id : 0;
    const [x, y] = px(lon, lat);
    dots.push(lit ? [x, y, lit] : [x, y]);
    if (lit) { sums[lit] = sums[lit] || [0, 0, 0]; sums[lit][0] += x; sums[lit][1] += y; sums[lit][2]++; }
  }
}
const centres = Object.fromEntries(Object.entries(sums).map(([id, [x, y, n]]) => [id, [+(x / n).toFixed(1), +(y / n).toFixed(1)]]));
const libreville = px(9.45, 0.39);

const out = `// Fichier généré par scripts/build-map.mjs (npm run carte). Ne pas modifier à la main.
// Contours : Natural Earth 1:50m, domaine public (paquet world-atlas).
export const CARTE_W = ${W};
export const CARTE_H = ${H};
export const PAYS = ${JSON.stringify(Object.fromEntries(Object.entries(LIT).map(([id, nom]) => [id, { nom, centre: centres[id] }])))};
export const LIBREVILLE = ${JSON.stringify(libreville)};
export const POINTS = ${JSON.stringify(dots)};
`;
writeFileSync(new URL('../src/data/carte.js', import.meta.url), out);
console.log(`${dots.length} points, ${W}x${H}`, centres);
