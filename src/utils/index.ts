import type { Project } from '../types';

/** Prefix a public-folder path with Vite's base so it works on user sites and project sites. */
export function asset(path: string | null | undefined, base: string = import.meta.env.BASE_URL): string {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('mailto:')) return path;
  return base.replace(/\/+$/, '') + '/' + path.replace(/^\/+/, '');
}

export function youtubeId(src: string): string {
  const m = src.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  return m ? m[1] : src;
}

export function formatRange(start: string, end?: string | null, current?: boolean | null): string {
  if (current) return `${start} – Present`;
  if (!end || end === start) return start;
  return `${start} – ${end}`;
}

export type SortKey = 'featured' | 'newest' | 'title';

export interface ProjectFilter {
  query: string;
  category: string; // 'all' or a category id
  status: string; // 'all' or a status id
  sort: SortKey;
}

export function filterProjects(list: Project[], f: ProjectFilter): Project[] {
  const q = f.query.trim().toLowerCase();
  const out = list.filter((p) => {
    if (f.category !== 'all' && !p.categories.includes(f.category)) return false;
    if (f.status !== 'all' && p.status !== f.status) return false;
    if (!q) return true;
    const hay = [p.title, p.shortDescription, ...p.tags, ...p.technologies, ...p.categories].join(' ').toLowerCase();
    return q.split(/\s+/).every((w) => hay.includes(w));
  });
  const sorted = [...out];
  if (f.sort === 'title') sorted.sort((a, b) => a.title.localeCompare(b.title));
  else if (f.sort === 'newest') sorted.sort((a, b) => (b.dateAdded ?? '').localeCompare(a.dateAdded ?? ''));
  else sorted.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  return sorted;
}

/** Projects added in the last N days (needs dateAdded in YYYY-MM-DD). */
export function isRecent(p: Project, now = new Date(), days = 60): boolean {
  if (!p.dateAdded) return false;
  const t = Date.parse(p.dateAdded);
  return Number.isFinite(t) && now.getTime() - t < days * 86400000 && now.getTime() >= t;
}

export function buildMailto(to: string, name: string, email: string, message: string): string {
  const subject = `Portfolio enquiry from ${name || 'a visitor'}`;
  const body = `${message}\n\n— ${name}${email ? ` (${email})` : ''}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function hasItems(a?: unknown[] | null): boolean {
  return Array.isArray(a) && a.length > 0;
}
