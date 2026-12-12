import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { projects, settings } from '../data';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { EmptyState } from '../components/EmptyState';
import { filterProjects, type SortKey } from '../utils';
import type { Project } from '../types';

export function ProjectsSection({ list = projects }: { list?: Project[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState<SortKey>('featured');

  // Only offer categories/statuses that actually have published projects.
  const cats = settings.projectCategories.filter((c) => list.some((p) => p.categories.includes(c.id)));
  const statuses = Object.entries(settings.projectStatuses).filter(([id]) => list.some((p) => p.status === id));
  const shown = useMemo(() => filterProjects(list, { query, category, status, sort }), [list, query, category, status, sort]);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <SectionHeading id="projects" title="Engineering projects" intro="Embedded, robotics and IoT builds. Open any project for its full write-up." />
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <label htmlFor="project-search" className="sr-only">Search projects</label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input id="project-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title, technology or tag" className="w-full rounded-md border border-line bg-card py-2.5 pl-9 pr-3 text-sm placeholder:text-muted" />
        </div>
        {statuses.length > 0 && (
          <div>
            <label htmlFor="project-status" className="sr-only">Filter by status</label>
            <select id="project-status" value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-md border border-line bg-card px-3 py-2.5 text-sm">
              <option value="all">Any status</option>
              {statuses.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </div>
        )}
        <div>
          <label htmlFor="project-sort" className="sr-only">Sort projects</label>
          <select id="project-sort" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="rounded-md border border-line bg-card px-3 py-2.5 text-sm">
            <option value="featured">Featured first</option>
            <option value="newest">Newest first</option>
            <option value="title">Title A–Z</option>
          </select>
        </div>
      </div>
      <div role="group" aria-label="Project categories" className="mb-8 flex flex-wrap gap-2">
        {[{ id: 'all', label: 'All Projects' }, ...cats].map((c) => (
          <button key={c.id} aria-pressed={category === c.id} onClick={() => setCategory(c.id)}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${category === c.id ? 'border-accent bg-accent text-bg' : 'border-line text-muted hover:border-accent hover:text-accent'}`}>{c.label}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} project{shown.length === 1 ? '' : 's'} shown</p>
      {shown.length === 0 ? <EmptyState title="No projects match." text="Try a different keyword or category." /> : (
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{shown.map((p) => <li key={p.id} className="flex [&>*]:w-full"><ProjectCard project={p} /></li>)}</ul>
      )}
    </section>
  );
}
