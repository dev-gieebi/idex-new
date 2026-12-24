// Mémorise la position de l'illustration cliquée, pour l'agrandir en ouverture de la fiche projet (GSAP Flip).
let last = null;
export const rememberArt = (slug, el) => {
  const r = el?.getBoundingClientRect();
  last = r ? { slug, left: r.left, top: r.top, width: r.width, height: r.height } : null;
};
export const takeArt = (slug) => {
  const v = last && last.slug === slug ? last : null;
  last = null;
  return v;
};
