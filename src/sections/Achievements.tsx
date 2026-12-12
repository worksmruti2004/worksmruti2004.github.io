import { ExternalLink } from 'lucide-react';
import { achievements } from '../data';
import { Icon } from '../components/Icon';
import { Img } from '../components/Img';
import { SectionHeading } from '../components/SectionHeading';

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="section">
      <SectionHeading id="achievements" title="Achievements" />
      <ul className="grid gap-5 md:grid-cols-2">
        {achievements.map((a) => (
          <li key={a.id}>
            <article className="panel h-full p-6">
              <div className="flex gap-4">
                <Icon name={a.icon ?? 'Award'} className="h-8 w-8 shrink-0 text-accent" />
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug">{a.title}</h3>
                  {(a.organization || a.date) && <p className="mt-1 text-sm text-accent">{[a.organization, a.date].filter(Boolean).join(' · ')}</p>}
                  {a.description && <p className="mt-2 text-sm text-muted">{a.description}</p>}
                </div>
              </div>
              {a.certificateImage && <Img src={a.certificateImage} alt={`Certificate: ${a.title}`} className="mt-4 aspect-[4/3] w-full rounded object-cover" />}
              {a.photos.length > 0 && <div className="mt-4 grid grid-cols-3 gap-2">{a.photos.map((p) => <Img key={p.src} src={p.src} alt={p.alt ?? a.title} className="aspect-square rounded object-cover" />)}</div>}
              {(a.verificationUrl || a.linkedin) && <p className="mt-4 flex gap-4 text-sm">{[['Verify', a.verificationUrl], ['LinkedIn post', a.linkedin]].filter(([, u]) => u).map(([l, u]) => <a key={l} className="inline-flex items-center gap-1 text-accent hover:underline" href={u!} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />{l}</a>)}</p>}
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
