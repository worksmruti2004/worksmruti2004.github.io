import { useState } from 'react';
import { Play } from 'lucide-react';
import { gallery, settings } from '../data';
import { Img } from '../components/Img';
import { Lightbox } from '../components/Lightbox';
import { SectionHeading } from '../components/SectionHeading';
import { EmptyState } from '../components/EmptyState';

export function Gallery() {
  const [cat, setCat] = useState('all');
  const [view, setView] = useState<number | null>(null);
  const cats = settings.gallery.categories.filter((c) => gallery.some((g) => g.category === c.id));
  const shown = gallery.filter((g) => cat === 'all' || g.category === cat);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section">
      <SectionHeading id="gallery" title="Gallery" intro="Photos and videos from projects, workshops and competitions." />
      {gallery.length === 0 ? <EmptyState title="Photos and videos are coming soon." /> : (
        <>
          <div role="group" aria-label="Gallery categories" className="mb-8 flex flex-wrap gap-2">
            {[{ id: 'all', label: 'All' }, ...cats].map((c) => <button key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className={`rounded-full border px-3.5 py-1.5 text-sm ${cat === c.id ? 'border-accent bg-accent text-bg' : 'border-line text-muted hover:border-accent hover:text-accent'}`}>{c.label}</button>)}
          </div>
          <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4 [&>li]:break-inside-avoid">
            {shown.map((g, i) => (
              <li key={g.id}>
                <button onClick={() => setView(i)} className="group relative block w-full overflow-hidden rounded-lg border border-line/60" aria-label={`Open ${g.caption ?? g.alt ?? 'media'}`}>
                  <Img src={g.thumb ?? (g.type === 'image' ? g.src : null)} alt={g.alt ?? g.caption ?? ''} className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                  {g.type === 'video' && <span className="absolute inset-0 flex items-center justify-center bg-black/30"><Play className="h-10 w-10 text-white" aria-hidden="true" /></span>}
                  {g.caption && <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-left text-sm text-white">{g.caption}</span>}
                </button>
              </li>
            ))}
          </ul>
          {view !== null && <Lightbox items={shown.map((g) => ({ src: g.src, alt: g.alt ?? g.caption, caption: g.caption, type: g.type, videoType: g.videoType }))} index={view} onIndex={setView} onClose={() => setView(null)} />}
        </>
      )}
    </section>
  );
}
