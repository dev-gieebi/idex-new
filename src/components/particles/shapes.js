// Formes du code validé (annexe), dessinées sur un canvas 2D de 300 × 300 puis échantillonnées.
const D_PATH = 'M164 89H203C230 101 246 128 246 158C246 200 215 231 176 231H123.5V130H191.5C200 136 205.5 146 205.5 157C205.5 174 192 187.5 175 187.5H164V152H148V203.5H176C201 203.5 220 183 220 158C220 139 210 122 194 115H164Z';

export const LOGO = (c) => { c.translate(150, 150); c.scale(1.72, 1.72); c.translate(-185, -160); c.fill(new Path2D(D_PATH)); c.beginPath(); c.ellipse(136, 102, 12.5, 13, 0, 0, 7); c.fill(); };
export const SERVEUR = (c) => { for (let i = 0; i < 4; i++) { const y = 30 + i * 62; c.fillStyle = '#0f0'; c.beginPath(); c.roundRect(36, y, 228, 50, 9); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.roundRect(43, y + 7, 214, 36, 5); c.fill(); c.globalCompositeOperation = 'source-over'; for (let k = 0; k < 7; k++) c.fillRect(56 + k * 15, y + 15, 7, 20); c.fillStyle = '#fff'; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(196 + k * 20, y + 25, 6, 0, 7); c.fill(); } } };
export const CODE = (c) => { c.fillStyle = '#fff'; c.beginPath(); c.roundRect(18, 44, 264, 212, 16); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.roundRect(27, 82, 246, 165, 8); c.fill(); for (const x of [40, 58, 76]) { c.beginPath(); c.arc(x, 63, 5.5, 0, 7); c.fill(); } c.globalCompositeOperation = 'source-over'; c.strokeStyle = '#0f0'; c.lineWidth = 17; c.lineJoin = 'round'; c.stroke(new Path2D('M108 122L66 164L108 206M192 122L234 164L192 206M166 112L134 216')); };
export const BOUCLIER = (c) => { c.fillStyle = '#0f0'; const p = new Path2D('M150 14L262 52V138C262 212 214 262 150 288C86 262 38 212 38 138V52Z'); c.fill(p); c.globalCompositeOperation = 'destination-out'; c.translate(150, 150); c.scale(0.86, 0.86); c.translate(-150, -150); c.fill(p); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.strokeStyle = '#fff'; c.lineWidth = 13; c.stroke(new Path2D('M82 146Q150 74 218 146Q150 218 82 146Z')); c.beginPath(); c.fillStyle = '#fff'; c.arc(150, 146, 24, 0, 7); c.fill(); };
export const ECRAN = (c) => { c.fillStyle = '#fff'; c.beginPath(); c.roundRect(20, 36, 260, 172, 14); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.roundRect(31, 47, 238, 150, 6); c.fill(); c.globalCompositeOperation = 'source-over'; c.fillRect(134, 208, 32, 40); c.fillRect(88, 246, 124, 14); c.fillStyle = '#0f0'; c.fill(new Path2D('M122 78L194 122L122 166Z')); };
/** Forme « 404 » pour la page introuvable (fillText). */
export const QUATRE_CENT_QUATRE = (c) => { c.font = '800 132px Archivo, "Archivo Variable", Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#0f0'; c.fillText('404', 150, 158); };

export const DRAW = [LOGO, SERVEUR, CODE, BOUCLIER, ECRAN];

/** Échantillonne n points (x, y, z, couleur) dans la forme dessinée. */
export const cloud = (f, n) => {
  const c = document.createElement('canvas');
  c.width = c.height = 300;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.fillStyle = '#0f0'; x.save(); f(x); x.restore();
  const d = x.getImageData(0, 0, 300, 300).data;
  const p = [];
  for (let i = 0; i < 9e4; i++) if (d[i * 4 + 3] > 128) p.push(i);
  const o = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const k = p[(Math.random() * p.length) | 0];
    o[i * 4] = ((k % 300) + Math.random() - 150) / 150;
    o[i * 4 + 1] = -(((k / 300) | 0) + Math.random() - 150) / 150;
    o[i * 4 + 2] = (Math.random() - 0.5) * 0.26;
    o[i * 4 + 3] = d[k * 4] > 128 ? 1 : 0;
  }
  return o;
};
