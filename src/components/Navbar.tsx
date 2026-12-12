import { useState } from 'react';
import { Menu, Moon, Sun, X, Download } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { profile, settings } from '../data';
import { asset } from '../utils';
import type { Theme } from '../hooks';

export const NAV: { id: string; label: string }[] = [
  { id: 'home', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' }, { id: 'skills', label: 'Skills' }, { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' }, { id: 'certifications', label: 'Certifications' },
  { id: 'gallery', label: 'Gallery' }, { id: 'contact', label: 'Contact' },
];
export const visibleNav = NAV.filter((n) => n.id === 'home' || settings.sections[n.id] !== false);

export function Navbar({ active, theme, onToggleTheme }: { active: string; theme: Theme; onToggleTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const { pathname } = useLocation();

  const go = (id: string) => {
    setOpen(false);
    if (pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', id === 'home' ? asset('/') : `#${id}`);
    } else nav({ pathname: '/', hash: id === 'home' ? '' : `#${id}` });
  };

  return (
    <header className="glass fixed inset-x-0 top-0 z-50">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <button onClick={() => go('home')} className="font-display text-lg font-bold tracking-tight">
          {profile.name.split(' ').map((w) => w[0]).join('')}<span className="text-accent">.</span>
          <span className="sr-only"> {profile.name} — home</span>
        </button>
        <ul className="hidden items-center gap-1 xl:flex">
          {visibleNav.filter((n) => n.id !== 'home').map((n) => (
            <li key={n.id}>
              <button onClick={() => go(n.id)} aria-current={pathname === '/' && active === n.id ? 'true' : undefined}
                className={`relative rounded px-2.5 py-2 text-sm transition-colors hover:text-accent ${pathname === '/' && active === n.id ? 'text-accent after:absolute after:inset-x-2.5 after:-bottom-0.5 after:h-px after:bg-accent' : 'text-muted'}`}>
                {n.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          {settings.resume.enabled && <a href={asset(settings.resume.path)} download={settings.resume.fileName} className="btn-primary max-sm:!hidden px-3 py-2"><Download className="h-4 w-4" aria-hidden="true" />Download Résumé</a>}
          <button onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} className="rounded-md p-2 text-muted hover:text-accent">
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button className="rounded-md p-2 xl:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="max-h-[80vh] overflow-y-auto border-t border-line/60 bg-bg xl:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3">
            {visibleNav.map((n) => (
              <li key={n.id}><button onClick={() => go(n.id)} className={`block w-full rounded px-2 py-3 text-left ${pathname === '/' && active === n.id ? 'text-accent' : ''}`}>{n.label}</button></li>
            ))}
            {settings.resume.enabled && <li className="pt-2 sm:hidden"><a href={asset(settings.resume.path)} download={settings.resume.fileName} className="btn-primary w-full"><Download className="h-4 w-4" aria-hidden="true" />Download Résumé</a></li>}
          </ul>
        </div>
      )}
    </header>
  );
}
