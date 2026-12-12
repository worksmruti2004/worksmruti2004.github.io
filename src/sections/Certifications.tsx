import { useState } from 'react';
import { Download, ExternalLink, Eye, FileBadge } from 'lucide-react';
import { certificates, settings } from '../data';
import { Img } from '../components/Img';
import { Lightbox } from '../components/Lightbox';
import { SectionHeading } from '../components/SectionHeading';
import { EmptyState } from '../components/EmptyState';
import { asset } from '../utils';

export function Certifications() {
  const [cat, setCat] = useState('all');
  const [view, setView] = useState<number | null>(null);
  const cats = settings.certificateCategories.filter((c) => certificates.some((x) => x.category === c.id));
  const shown = certificates.filter((c) => cat === 'all' || c.category === cat);
  const previewable = shown.filter((c) => c.image);

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="section">
      <SectionHeading id="certifications" title="Certifications" />
      {cats.length > 1 && (
        <div role="group" aria-label="Certificate categories" className="mb-8 flex flex-wrap gap-2">
          {[{ id: 'all', label: 'All' }, ...cats].map((c) => <button key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className={`rounded-full border px-3.5 py-1.5 text-sm ${cat === c.id ? 'border-accent bg-accent text-bg' : 'border-line text-muted hover:border-accent hover:text-accent'}`}>{c.label}</button>)}
        </div>
      )}
      {shown.length === 0 ? <EmptyState title="No certificates in this category." /> : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((c) => {
            const pi = previewable.findIndex((x) => x.id === c.id);
            return (
              <li key={c.id}>
                <article className="panel flex h-full flex-col overflow-hidden">
                  {c.image ? <Img src={c.image} alt={`Certificate: ${c.name}`} className="aspect-[4/3] w-full object-cover" />
                    : <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 border-b border-dashed border-line bg-bg2 text-muted"><FileBadge className="h-9 w-9 opacity-60" aria-hidden="true" /><span className="text-xs">Certificate file not uploaded yet</span></div>}
                  <div className="flex flex-1 flex-col p-5">
                    {c.placeholder && !c.image && <p className="mb-2 w-fit rounded border border-amber-500/50 px-2 py-0.5 text-xs text-amber-500">Placeholder</p>}
                    <h3 className="font-display font-semibold leading-snug">{c.name}</h3>
                    <p className="mt-1 text-sm text-accent">{c.issuer}</p>
                    <p className="mt-1 text-sm text-muted">{[c.issueDate, c.credentialId && `ID ${c.credentialId}`].filter(Boolean).join(' · ')}</p>
                    <div className="mt-auto flex flex-wrap gap-3 pt-4 text-sm">
                      {c.image && pi >= 0 && <button className="inline-flex items-center gap-1 text-accent hover:underline" onClick={() => setView(pi)}><Eye className="h-4 w-4" aria-hidden="true" />Preview</button>}
                      {(c.pdf || c.image) && <a className="inline-flex items-center gap-1 text-accent hover:underline" href={asset(c.pdf ?? c.image)} download><Download className="h-4 w-4" aria-hidden="true" />Download</a>}
                      {c.verificationUrl && <a className="inline-flex items-center gap-1 text-accent hover:underline" href={c.verificationUrl} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4" aria-hidden="true" />Verify</a>}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
      {view !== null && <Lightbox items={previewable.map((c) => ({ src: c.image!, alt: c.name, caption: `${c.name} — ${c.issuer}` }))} index={view} onIndex={setView} onClose={() => setView(null)} />}
    </section>
  );
}
