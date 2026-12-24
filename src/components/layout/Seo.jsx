import { useEffect } from 'react';
import { seoFor } from '../../seo';

function setMeta(selector, attr, name, value) {
  let el = document.head.querySelector(selector);
  if (value == null) { el?.remove(); return; }
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute(selector.startsWith('link') ? 'href' : 'content', value);
}

/**
 * Met à jour titre, description, canonique et robots lors de la navigation.
 * Le <head> complet (partage, données structurées) est écrit au pré-rendu (scripts/prerender.mjs).
 */
export default function Seo({ path }) {
  useEffect(() => {
    const m = seoFor(path ?? window.location.pathname);
    document.title = m.title;
    setMeta('meta[name="description"]', 'name', 'description', m.description);
    setMeta('link[rel="canonical"]', 'rel', 'canonical', m.canonical);
    setMeta('meta[name="robots"]', 'name', 'robots', m.noindex ? 'noindex' : null);
    setMeta('meta[property="og:title"]', 'property', 'og:title', m.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', m.description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', m.canonical);
  }, [path]);
  return null;
}
