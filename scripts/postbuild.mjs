// Runs after `vite build`:
//  - writes a static page per project (dist/projects/<slug>/index.html) with its own <title>, description and Open Graph tags
//  - writes dist/404.html (SPA fallback for GitHub Pages) and dist/sitemap.xml
//  - rewrites robots.txt sitemap line to the configured site URL
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const read = (f) => JSON.parse(readFileSync(join(root, 'src/data', f), 'utf8'));
const settings = read('settings.json');
const projects = read('projects.json').filter((p) => p.state === 'published');

const site = (process.env.SITE_URL || settings.site.url).replace(/\/$/, '');
let base = process.env.BASE_PATH || '/';
if (!base.startsWith('/')) base = '/' + base;
if (!base.endsWith('/')) base += '/';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (p) => (/^https?:/.test(p) ? p : `${site}${base}${String(p).replace(/^\/+/, '')}`);
const html = readFileSync(join(dist, 'index.html'), 'utf8');

function withMeta(src, { title, description, url, image, jsonLd }) {
  let out = src
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(url)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${esc(url)}$2`)
    .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${esc(image)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${esc(image)}$2`);
  if (jsonLd) out = out.replace('</head>', () => `<script type="application/ld+json" data-prerendered>${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script></head>`);
  return out;
}

const og = abs(settings.site.ogImage);
const home = withMeta(html, {
  title: settings.site.title, description: settings.site.description, url: `${site}${base}`, image: og,
  jsonLd: { '@context': 'https://schema.org', '@type': 'Person', name: 'Smruti Ranjan Rout', jobTitle: 'Robotics & Embedded Engineer', url: `${site}${base}`, description: settings.site.description },
});
writeFileSync(join(dist, 'index.html'), home);
writeFileSync(join(dist, '404.html'), html); // generic head; the app renders its own "not found" view

for (const p of projects) {
  const dir = join(dist, 'projects', p.slug);
  mkdirSync(dir, { recursive: true });
  const url = `${site}${base}projects/${p.slug}/`;
  writeFileSync(join(dir, 'index.html'), withMeta(html, {
    title: `${p.title} | Smruti Ranjan Rout`, description: p.shortDescription, url,
    image: p.thumbnail ? abs(p.thumbnail) : og,
    jsonLd: { '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.title, description: p.shortDescription, url, author: { '@type': 'Person', name: 'Smruti Ranjan Rout' }, keywords: [...(p.tags || []), ...(p.technologies || [])].join(', ') },
  }));
}

const urls = [`${site}${base}`, ...projects.map((p) => `${site}${base}projects/${p.slug}/`)];
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}${base}sitemap.xml\n`);
if (!existsSync(join(dist, 'sitemap.xml'))) throw new Error('sitemap not written');
console.log(`postbuild: ${projects.length} project page(s), sitemap, 404.html, base="${base}", site="${site}"`);
