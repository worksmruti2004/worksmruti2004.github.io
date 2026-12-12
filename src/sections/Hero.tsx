import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile, settings } from '../data';
import { CircuitBackground } from '../components/CircuitBackground';
import { Img } from '../components/Img';
import { useTypewriter, usePrefersReducedMotion } from '../hooks';
import { asset } from '../utils';

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const role = useTypewriter(profile.roles, reduced);
  const initials = profile.name.split(' ').map((w) => w[0]).join('').slice(0, 2);
  const email = settings.contact.showEmail ? profile.contact.email : null;
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-line/50 bg-bg2/40 pt-16">
      <CircuitBackground />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1.4fr_1fr] md:py-28">
        <div>
          <p className="font-display text-xl font-medium text-accent" aria-live="off">
            <span className="sr-only">{profile.roles.join(', ')}</span>
            <span aria-hidden="true">{role}<span className="ml-0.5 inline-block w-[2px] animate-pulse bg-accent align-middle" style={{ height: '1.1em' }} /></span>
          </p>
          <h1 id="hero-title" className="mt-3 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">{profile.name}</h1>
          <p className="mt-4 text-2xl font-medium text-fg/90 sm:text-3xl">{profile.heroHeadline}</p>
          <p className="mt-5 max-w-xl text-lg text-muted">{profile.heroText}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="btn-primary" onClick={() => go('projects')}>View my projects</button>
            {settings.resume.enabled && <a className="btn-ghost" href={asset(settings.resume.path)} download={settings.resume.fileName}><Download className="h-4 w-4" aria-hidden="true" />Download Résumé</a>}
            <button className="btn-ghost" onClick={() => go('contact')}>Contact me</button>
          </div>
          <ul className="mt-8 flex gap-4 text-muted" aria-label="Social links">
            {profile.social.github && <li><a className="hover:text-accent" href={profile.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github className="h-6 w-6" /></a></li>}
            {profile.social.linkedin && <li><a className="hover:text-accent" href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin className="h-6 w-6" /></a></li>}
            {email && <li><a className="hover:text-accent" href={`mailto:${email}`} aria-label="Send an email"><Mail className="h-6 w-6" /></a></li>}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-xs">
          <div className="glass relative aspect-[4/5] overflow-hidden rounded-xl p-2">
            {profile.photo ? (
              <Img src={profile.photo} alt={profile.photoAlt ?? profile.name} eager className="h-full w-full rounded-lg object-cover" />
            ) : (
              <div role="img" aria-label="Profile photo placeholder" className="flex h-full w-full items-center justify-center rounded-lg bg-bg2 font-display text-7xl font-bold text-accent/70">{initials}</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
