import { useState } from 'react';
import { ChevronDown, ExternalLink, FileText, MapPin } from 'lucide-react';
import { experience } from '../data';
import { SectionHeading } from '../components/SectionHeading';
import { Img } from '../components/Img';
import { Reveal } from '../components/Reveal';
import { asset, formatRange, hasItems } from '../utils';
import type { Experience as Exp } from '../types';

function Card({ e }: { e: Exp }) {
  const [open, setOpen] = useState(false);
  const cert = e.certificate?.file ?? e.certificate?.url;
  return (
    <li className="relative pl-8 sm:pl-10">
      <span className={`absolute left-0 top-6 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent ${e.current ? 'bg-accent' : 'bg-bg'}`} aria-hidden="true" />
      <Reveal>
        <article className="panel p-5 sm:p-6">
          <div className="flex gap-4">
            {e.logo ? <Img src={e.logo} alt={`${e.organization} logo`} className="h-12 w-12 shrink-0 rounded bg-white object-contain p-1" />
              : <div aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-bg2 font-display text-lg font-bold text-accent">{e.organization[0]}</div>}
            <div className="min-w-0">
              <h3 className="text-lg font-bold leading-snug">{e.role}</h3>
              <p className="font-medium text-accent">{e.organization}</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-muted">
                <span>{formatRange(e.start, e.end, e.current)}</span>
                {e.location && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{e.location}</span>}
                {e.type && <span>{e.type}</span>}
              </p>
            </div>
          </div>
          {e.summary && <p className="mt-4 text-muted">{e.summary}</p>}
          {hasItems(e.achievements) && <ul className="mt-4 space-y-1.5 border-l-2 border-accent/60 pl-4 text-sm">{e.achievements.map((a) => <li key={a}>{a}</li>)}</ul>}
          {hasItems(e.technologies) && <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">{e.technologies.map((t) => <li key={t} className="chip">{t}</li>)}</ul>}
          {(hasItems(e.responsibilities) || e.details || hasItems(e.photos)) && (
            <>
              <button className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent" aria-expanded={open} aria-controls={`exp-${e.id}`} onClick={() => setOpen((o) => !o)}>
                {open ? 'Hide details' : 'Show details'}<ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {open && (
                <div id={`exp-${e.id}`} className="mt-3 space-y-4 text-sm text-muted">
                  {hasItems(e.responsibilities) && <ul className="list-disc space-y-1.5 pl-5">{e.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>}
                  {e.details && <p>{e.details}</p>}
                  {hasItems(e.photos) && <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{e.photos.map((p) => <figure key={p.src}><Img src={p.src} alt={p.alt ?? ''} className="aspect-video w-full rounded object-cover" />{p.caption && <figcaption className="mt-1 text-xs">{p.caption}</figcaption>}</figure>)}</div>}
                </div>
              )}
            </>
          )}
          {(cert || e.linkedin) && (
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              {cert && <a className="inline-flex items-center gap-1 text-accent hover:underline" href={asset(cert)} target="_blank" rel="noopener noreferrer"><FileText className="h-4 w-4" aria-hidden="true" />{e.certificate?.label ?? 'Certificate'}</a>}
              {e.linkedin && <a className="inline-flex items-center gap-1 text-accent hover:underline" href={e.linkedin} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4" aria-hidden="true" />LinkedIn post</a>}
            </div>
          )}
        </article>
      </Reveal>
    </li>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <SectionHeading id="experience" title="Professional experience" />
      <ol className="relative space-y-6 border-l border-line/80">{experience.map((e) => <Card key={e.id} e={e} />)}</ol>
    </section>
  );
}
