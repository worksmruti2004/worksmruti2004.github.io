import { useMemo, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, Github } from 'lucide-react';
import { certificates, projects, settings } from '../data';
import { Img } from '../components/Img';
import { Lightbox, type LightboxItem } from '../components/Lightbox';
import { ModelViewer } from '../components/ModelViewer';
import { StatusBadge } from '../components/StatusBadge';
import { useSeo } from '../hooks/useSeo';
import { asset, hasItems, youtubeId } from '../utils';
import type { Media } from '../types';
import { NotFound } from './NotFound';

function Block({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mt-10"><h2 className="mb-3 text-xl font-bold">{title}</h2>{children}</section>;
}
const List = ({ items }: { items: string[] }) => <ul className="list-disc space-y-1.5 pl-5 text-muted">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
const Chips = ({ items }: { items: string[] }) => <ul className="flex flex-wrap gap-2">{items.map((i) => <li key={i} className="chip py-1 text-sm text-fg">{i}</li>)}</ul>;

export function ProjectDetail() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  const [view, setView] = useState<number | null>(null);

  const gallery: Media[] = useMemo(() => (p ? [...p.photos, ...p.cad, ...p.pcb] : []), [p]);
  const items: LightboxItem[] = gallery.map((m) => ({ src: m.src, alt: m.alt, caption: m.caption }));
  const jsonLd = useMemo(() => p && ({
    '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.title, description: p.shortDescription,
    author: { '@type': 'Person', name: 'Smruti Ranjan Rout' }, keywords: [...p.tags, ...p.technologies].join(', '),
    url: `${settings.site.url.replace(/\/$/, '')}${asset(`projects/${p.slug}/`)}`,
  }), [p]);
  useSeo({ title: p?.title, description: p?.shortDescription, path: p ? `/projects/${p.slug}/` : '/404', image: p?.thumbnail, jsonLd: jsonLd ?? undefined });

  if (!p) return <NotFound />;

  const diagrams = [['Block diagram', p.blockDiagram], ['Circuit diagram', p.circuitDiagram], ['Flowchart', p.flowchart]] as const;
  const shownDiagrams = diagrams.filter(([, m]) => !!m) as [string, Media][];
  const rel = certificates.filter((c) => p.certificates.includes(c.id));
  const idx = projects.findIndex((x) => x.id === p.id);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8">
      <Link to="/#projects" className="inline-flex items-center gap-1 text-sm text-accent hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" />All projects</Link>
      <header className="mt-4">
        <div className="flex flex-wrap items-center gap-2"><StatusBadge status={p.status} />{p.categories.map((c) => <span key={c} className="chip">{settings.projectCategories.find((x) => x.id === c)?.label ?? c}</span>)}</div>
        <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-3 text-lg text-muted">{p.shortDescription}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {p.githubUrl && <a className="btn-ghost" href={p.githubUrl} target="_blank" rel="noopener noreferrer"><Github className="h-4 w-4" aria-hidden="true" />Source code</a>}
          {p.report && <a className="btn-ghost" href={asset(p.report)} target="_blank" rel="noopener noreferrer"><FileText className="h-4 w-4" aria-hidden="true" />Project report (PDF)</a>}
        </div>
      </header>
      {p.thumbnail && <Img src={p.thumbnail} alt={`${p.title} — main image`} eager className="mt-8 w-full rounded-lg border border-line/60 object-cover" />}

      {p.overview && <Block title="Overview"><p className="text-muted">{p.overview}</p></Block>}
      {p.problemStatement && <Block title="Problem statement"><p className="text-muted">{p.problemStatement}</p></Block>}
      {hasItems(p.objectives) && <Block title="Objectives"><List items={p.objectives} /></Block>}
      {hasItems(p.timeline) && <Block title="Development timeline"><ol className="space-y-3 border-l border-line pl-5">{p.timeline.map((t) => <li key={t.label}><p className="font-semibold">{t.label}</p>{t.description && <p className="text-sm text-muted">{t.description}</p>}</li>)}</ol></Block>}
      {p.role && <Block title="My role and contribution"><p className="text-muted">{p.role}</p></Block>}
      {hasItems(p.technologies) && <Block title="Technologies used"><Chips items={p.technologies} /></Block>}
      {hasItems(p.hardware) && <Block title="Hardware components"><Chips items={p.hardware} /></Block>}
      {hasItems(p.software) && <Block title="Software requirements"><Chips items={p.software} /></Block>}
      {p.workingPrinciple && <Block title="Working principle"><p className="text-muted">{p.workingPrinciple}</p></Block>}
      {p.architecture && <Block title="System architecture"><p className="text-muted">{p.architecture}</p></Block>}
      {shownDiagrams.map(([label, m]) => <Block key={label} title={label}><figure><Img src={m.src} alt={m.alt ?? `${p.title} ${label.toLowerCase()}`} className="w-full rounded-lg border border-line/60 bg-white object-contain" />{m.caption && <figcaption className="mt-2 text-sm text-muted">{m.caption}</figcaption>}</figure></Block>)}
      {hasItems(p.algorithm) && <Block title="Algorithm"><ol className="list-decimal space-y-1.5 pl-5 text-muted">{p.algorithm.map((s) => <li key={s}>{s}</li>)}</ol></Block>}
      {p.model && (p.model.format === 'glb' ? <Block title="3D model"><ModelViewer src={p.model.src} alt={p.model.alt} /></Block> : <Block title="3D model"><p className="text-sm text-muted">STL previews are not supported directly. Convert the file to GLB to enable the interactive preview, or <a className="text-accent underline" href={asset(p.model.src)} download>download the STL</a>.</p></Block>)}
      {gallery.length > 0 && (
        <Block title="Photographs and designs">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">{gallery.map((m, i) => <li key={m.src}><button className="block w-full overflow-hidden rounded-lg border border-line/60" aria-label={`Open ${m.caption ?? m.alt ?? 'image'} full screen`} onClick={() => setView(i)}><Img src={m.src} alt={m.alt ?? ''} className="aspect-[4/3] w-full object-cover" /></button></li>)}</ul>
        </Block>
      )}
      {hasItems(p.videos) && (
        <Block title="Demonstration videos">
          <div className="space-y-5">{p.videos.map((v) => v.type === 'youtube'
            ? <iframe key={v.src} className="aspect-video w-full rounded-lg" title={v.title ?? `${p.title} video`} loading="lazy" src={`https://www.youtube-nocookie.com/embed/${youtubeId(v.src)}`} allow="encrypted-media; picture-in-picture" allowFullScreen />
            : <video key={v.src} className="w-full rounded-lg" controls preload="none" poster={v.poster ? asset(v.poster) : undefined} src={asset(v.src)} aria-label={v.title ?? `${p.title} video`} />)}</div>
        </Block>
      )}
      {p.testing && <Block title="Testing methodology"><p className="text-muted">{p.testing}</p></Block>}
      {hasItems(p.results) && <Block title="Results and observations"><List items={p.results} /></Block>}
      {hasItems(p.challenges) && <Block title="Challenges faced"><List items={p.challenges} /></Block>}
      {hasItems(p.solutions) && <Block title="Solutions implemented"><List items={p.solutions} /></Block>}
      {hasItems(p.applications) && <Block title="Applications"><List items={p.applications} /></Block>}
      {hasItems(p.futureScope) && <Block title="Future scope"><List items={p.futureScope} /></Block>}
      {rel.length > 0 && <Block title="Related certificates"><ul className="space-y-1 text-muted">{rel.map((c) => <li key={c.id}>{c.name} — {c.issuer}</li>)}</ul></Block>}

      {projects.length > 1 && <nav className="mt-14 border-t border-line/60 pt-6" aria-label="Next project"><Link to={`/projects/${next.slug}`} className="text-accent hover:underline">Next project: {next.title}</Link></nav>}
      {view !== null && <Lightbox items={items} index={view} onIndex={setView} onClose={() => setView(null)} />}
    </article>
  );
}
