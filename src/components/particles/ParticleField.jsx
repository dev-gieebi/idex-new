import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../lib/gsap';
import { Symbol } from '../brand/Logo';
import { VERTEX, FRAGMENT } from './shaders';
import { cloud } from './shapes';
import s from './ParticleField.module.css';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };

/** Réglages de l'annexe (accueil) : position et taille du nuage selon l'écran. */
export const HERO_LAYOUT = ({ A, H, small }) => ({
  px: small ? 3.1 : Math.max(3.2, H / 250),
  al: small ? 0.9 : 1,
  sc: small ? Math.min(0.5, A * 0.78) : Math.min(0.68, A * 0.45),
  o: small ? [0, 0.42] : [0.46, 0.04],
});

/**
 * Nuage de particules WebGL (sans bibliothèque), porté de l'annexe.
 * - shapes : fonctions de dessin ; getProgress() renvoie 0 … shapes.length - 1.
 * - 11 000 points sur ordinateur, 5 200 sur mobile ; densité de pixels limitée à 1,75 et 1,5.
 * - Rendu arrêté hors écran ou onglet masqué ; symbole iD en SVG si WebGL manque.
 * - Le canvas est créé dans l'effet : tout est libéré au démontage (compatible mode strict).
 */
export default function ParticleField({ shapes, getProgress, layout = HERO_LAYOUT, className = '', reformOnLeave = false, fallback = null }) {
  const box = useRef(null);
  const [noGL, setNoGL] = useState(false);
  const progress = useRef(getProgress);
  progress.current = getProgress;

  useEffect(() => {
    // Démarrage juste après le premier affichage, pour ne pas retarder la page.
    let stop = null;
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200));
    const cancel = window.cancelIdleCallback || clearTimeout;
    let alive = true;
    let id;
    const list = shapes.length > 1 ? shapes : [shapes[0], shapes[0]];
    const N = window.innerWidth <= 860 ? 5200 : 11000;
    const clouds = [];
    const step = () => {
      if (!alive) return;
      if (clouds.length < list.length) {
        clouds.push(cloud(list[clouds.length], N));
        id = idle(step, { timeout: 400 });
      } else stop = boot(clouds, N);
    };
    id = idle(step, { timeout: 900 });
    return () => { alive = false; cancel(id); stop?.(); };
    // shapes et layout sont fixes pour une instance.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function boot(clouds, N) {
    const host = box.current;
    if (!host) return undefined;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cv = document.createElement('canvas');
    host.appendChild(cv);
    const gl = cv.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
    if (!gl) { cv.remove(); setNoGL(true); return undefined; }

    let W = 0; let H = 0; let D = 1; let small = false;
    const size = () => {
      small = window.innerWidth <= 860;
      D = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
      W = cv.clientWidth; H = cv.clientHeight;
      if (W) { cv.width = W * D; cv.height = H * D; gl.viewport(0, 0, cv.width, cv.height); }
    };

    const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const vs = sh(gl.VERTEX_SHADER, VERTEX);
    const fs = sh(gl.FRAGMENT_SHADER, FRAGMENT);
    const pr = gl.createProgram();
    gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); setNoGL(true); return undefined; }
    gl.useProgram(pr); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const mk = (d) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };
    const bufs = clouds.map((c) => mk(c));
    const rb = mk(Float32Array.from({ length: N * 3 }, Math.random));
    const ri = gl.getAttribLocation(pr, 'r');
    gl.enableVertexAttribArray(ri); gl.vertexAttribPointer(ri, 3, gl.FLOAT, false, 0, 0);
    const U = { a: gl.getAttribLocation(pr, 'a'), b: gl.getAttribLocation(pr, 'b') };
    gl.enableVertexAttribArray(U.a); gl.enableVertexAttribArray(U.b);
    for (const n of ['t', 'm', 'asp', 'px', 'k', 'o', 'rot', 'mo', 'sc', 'al']) U[n] = gl.getUniformLocation(pr, n);

    let lost = false;
    const onLost = (e) => { e.preventDefault(); lost = true; setNoGL(true); };
    cv.addEventListener('webglcontextlost', onLost);

    const mouse = { x: 9, y: 9, tx: 0, ty: 0, rx: 0, ry: 0 };
    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1; mouse.y = 1 - (e.clientY / window.innerHeight) * 2;
      mouse.tx = mouse.x; mouse.ty = mouse.y;
    };
    const onLeave = () => { if (reformOnLeave) { mouse.x = 9; mouse.y = 9; } };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', size);
    size();

    const max = clouds.length - 1;
    const paint = (T, p) => {
      const i = Math.min(max - 1, Math.floor(p)); const f = ss(0.3, 0.88, p - i);
      for (const [k, j] of [['a', i], ['b', i + 1]]) { gl.bindBuffer(gl.ARRAY_BUFFER, bufs[j]); gl.vertexAttribPointer(U[k], 4, gl.FLOAT, false, 0, 0); }
      const A = W / H; const L = layout({ A, H, small });
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(U.t, calm ? 9 : T); gl.uniform1f(U.m, f); gl.uniform1f(U.asp, A); gl.uniform1f(U.k, 2.6);
      gl.uniform1f(U.px, L.px * D); gl.uniform1f(U.al, L.al); gl.uniform1f(U.sc, L.sc);
      gl.uniform2f(U.o, L.o[0], L.o[1]);
      gl.uniform2f(U.rot, (calm ? -0.25 : Math.sin(T * 0.4) * 0.38) + mouse.rx * 0.35, -mouse.ry * 0.22);
      gl.uniform2f(U.mo, mouse.x, mouse.y);
      gl.drawArrays(gl.POINTS, 0, N);
    };

    // Rendu uniquement quand le canvas est visible (l'onglet masqué suspend déjà requestAnimationFrame).
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(host);
    const t0 = performance.now();
    const tick = () => {
      if (!visible || lost || document.hidden || !W) return;
      mouse.rx += (mouse.tx - mouse.rx) * 0.05; mouse.ry += (mouse.ty - mouse.ry) * 0.05;
      paint((performance.now() - t0) / 1e3, clamp(progress.current ? progress.current() : 0, 0, max));
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', size);
      cv.removeEventListener('webglcontextlost', onLost);
      if (!lost) {
        [...bufs, rb].forEach((b) => gl.deleteBuffer(b));
        gl.deleteProgram(pr); gl.deleteShader(vs); gl.deleteShader(fs);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
      cv.remove();
    };
  }

  return (
    <div ref={box} className={`${s.cv} ${className}`} aria-hidden="true">
      {noGL ? (fallback || <Symbol className={s.alt} />) : null}
    </div>
  );
}
