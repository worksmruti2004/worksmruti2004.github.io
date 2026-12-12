import { skills } from '../data';
import { Icon } from '../components/Icon';
import { SectionHeading } from '../components/SectionHeading';

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <SectionHeading id="skills" title="Technical skills" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((c) => (
          <section key={c.id} aria-labelledby={`sk-${c.id}`} className="panel p-5">
            <h3 id={`sk-${c.id}`} className="flex items-center gap-2 font-display text-lg font-semibold"><Icon name={c.icon} className="h-5 w-5 text-accent" />{c.name}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {c.skills.map((s) => (
                <li key={s.name} className="chip py-1 text-sm text-fg">
                  {s.name}
                  {(s.level || s.note) && <span className="ml-1.5 text-xs text-muted">{s.level ?? s.note}</span>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
