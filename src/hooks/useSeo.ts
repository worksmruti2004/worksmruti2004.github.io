import { useEffect } from 'react';
import { settings } from '../data';
import { asset } from '../utils';

interface Seo { title?: string; description?: string; path?: string; image?: string | null; jsonLd?: object }

function setMeta(sel: string, attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(sel);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', value);
}

/** Keeps head metadata correct during client-side navigation. (Initial HTML is pre-rendered by scripts/postbuild.mjs.) */
export function useSeo({ title, description, path = '/', image, jsonLd }: Seo) {
  useEffect(() => {
    const t = title ? `${title} | Smruti Ranjan Rout` : settings.site.title;
    const d = description ?? settings.site.description;
    const origin = settings.site.url.replace(/\/$/, '');
    const url = origin + asset(path);
    document.head.querySelector('script[data-prerendered]')?.remove();
    const img = /^https?:/.test(image ?? '') ? (image as string) : origin + asset(image ?? settings.site.ogImage);
    document.title = t;
    setMeta('meta[name="description"]', 'name', 'description', d);
    setMeta('meta[property="og:title"]', 'property', 'og:title', t);
    setMeta('meta[property="og:description"]', 'property', 'og:description', d);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[property="og:image"]', 'property', 'og:image', img);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', t);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', d);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', img);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = url;
    let ld: HTMLScriptElement | null = null;
    if (jsonLd) {
      ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.dataset.page = 'true';
      ld.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(ld);
    }
    return () => { ld?.remove(); };
  }, [title, description, path, image, jsonLd]);
}
