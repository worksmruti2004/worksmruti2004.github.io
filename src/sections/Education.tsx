import { ExternalLink } from 'lucide-react';
import { education } from '../data';
import { Img } from '../components/Img';
import { SectionHeading } from '../components/SectionHeading';
import { formatRange } from '../utils';

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <SectionHeading id="education" title="Education" />
      <ol className="relative space-y-6 border-l border-line/80">
        {education.map((e) => (
          <li key={e.id} className="relative pl-8 sm:pl-10">
            <span className="absolute left-0 top-6 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-bg" aria-hidden="true" />
            <article className="panel flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                {e.logo && <Img src={e.logo} alt={`${e.institution} logo`} className="h-12 w-12 rounded bg-white object-contain p-1" />}
                <div>
                  <h3 className="text-lg font-bold">{e.institution}</h3>
                  <p className="text-accent">{e.qualification}</p>
                  <p className="mt-1 text-sm text-muted">{formatRange(e.start, e.end)}{e.location ? ` · ${e.location}` : ''}</p>
                  {e.status && <p className="mt-1 text-sm text-muted">{e.status}</p>}
                  {e.note && <p className="mt-1 text-sm text-muted">{e.note}</p>}
                  {e.documentUrl && <a className="mt-2 inline-flex items-center gap-1 text-sm text-accent hover:underline" href={e.documentUrl} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />Academic document</a>}
                </div>
              </div>
              {e.gradeValue && <p className="shrink-0 rounded border border-line bg-bg2 px-4 py-2 text-center"><span className="block text-xs text-muted">{e.gradeLabel}</span><span className="font-display text-2xl font-bold text-accent">{e.gradeValue}</span></p>}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
