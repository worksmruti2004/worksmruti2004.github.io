import { profile } from '../data';
import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { hasItems } from '../utils';

export function About() {
  const a = profile.about;
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <SectionHeading id="about" title="About me" />
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="space-y-4 text-muted">
          {a.paragraphs.map((p) => <p key={p}>{p}</p>)}
          {hasItems(a.currentWork) && <div><h3 className="mb-2 font-display text-lg font-semibold text-fg">Current work</h3><ul className="list-disc space-y-1 pl-5">{a.currentWork.map((x) => <li key={x}>{x}</li>)}</ul></div>}
          {hasItems(a.careerObjectives) && <div><h3 className="mb-2 font-display text-lg font-semibold text-fg">Career objective</h3><ul className="list-disc space-y-1 pl-5">{a.careerObjectives.map((x) => <li key={x}>{x}</li>)}</ul></div>}
          {hasItems(a.interests) && <div><h3 className="mb-2 font-display text-lg font-semibold text-fg">Interests</h3><ul className="flex flex-wrap gap-2">{a.interests.map((x) => <li key={x} className="chip">{x}</li>)}</ul></div>}
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {a.focusAreas.map((f) => (
            <li key={f.title} className="panel p-5">
              <Icon name={f.icon} className="h-6 w-6 text-accent" />
              <h3 className="mt-3 font-display font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
