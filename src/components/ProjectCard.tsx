import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import type { Project } from '../types';
import { Img } from './Img';
import { StatusBadge } from './StatusBadge';
import { isRecent } from '../utils';

export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="panel group relative flex flex-col overflow-hidden transition-colors hover:border-accent/70">
      {p.thumbnail ? (
        <Img src={p.thumbnail} alt={`${p.title} thumbnail`} className="aspect-[16/9] w-full object-cover" />
      ) : (
        <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-bg2" aria-hidden="true">
          <svg viewBox="0 0 160 90" className="h-full w-full text-accent/30"><g fill="none" stroke="currentColor" strokeWidth="1"><path d="M0 60H40L50 50H110L120 60H160" /><path d="M0 30H30L40 40H90L100 30H160" /><circle cx="50" cy="50" r="3" /><circle cx="110" cy="50" r="3" /><circle cx="40" cy="40" r="3" /><circle cx="100" cy="30" r="3" /></g></svg>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={p.status} />
          {p.featured && <span className="inline-flex items-center gap-1 text-xs text-accent"><Star className="h-3.5 w-3.5" aria-hidden="true" />Featured</span>}
          {isRecent(p) && <span className="text-xs text-accent2">Recently added</span>}
        </div>
        <h3 className="text-lg font-bold leading-snug">
          <Link to={`/projects/${p.slug}`} className="after:absolute after:inset-0 hover:text-accent focus-visible:outline-none">{p.title}</Link>
        </h3>
        <p className="text-sm text-muted">{p.shortDescription}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Technologies">
          {(p.tags.length ? p.tags : p.technologies).slice(0, 5).map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
      </div>
    </article>
  );
}
