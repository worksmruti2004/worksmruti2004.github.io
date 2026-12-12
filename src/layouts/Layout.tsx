import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar, visibleNav } from '../components/Navbar';
import { BackToTop } from '../components/BackToTop';
import { profile } from '../data';
import { useActiveSection, useTheme } from '../hooks';
import { settings } from '../data';

export function Layout({ children }: { children: ReactNode }) {
  const { theme, toggle } = useTheme(settings.theme.default);
  const active = useActiveSection(visibleNav.map((n) => n.id));
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-bg">Skip to content</a>
      <Navbar active={active} theme={theme} onToggleTheme={toggle} />
      <main id="main">{children}</main>
      <footer className="border-t border-line/60 py-8 text-center text-sm text-muted">
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </footer>
      <BackToTop />
    </>
  );
}
