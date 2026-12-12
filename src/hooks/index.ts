import { useEffect, useState, useCallback } from 'react';

export type Theme = 'dark' | 'light';

export function useTheme(defaultTheme: Theme) {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const s = localStorage.getItem('theme');
      if (s === 'dark' || s === 'light') return s;
    } catch { /* storage unavailable */ }
    return defaultTheme;
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* ignore */ }
  }, [theme]);
  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
  return { theme, toggle };
}

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? '');
  const key = ids.join('|');
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return active;
}

export function useScrolled(offset = 600) {
  const [s, setS] = useState(false);
  useEffect(() => {
    const on = () => setS(window.scrollY > offset);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [offset]);
  return s;
}

export function useTypewriter(words: string[], reduced: boolean) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(reduced ? words[0] ?? '' : '');
  useEffect(() => {
    if (reduced || words.length === 0) return;
    const word = words[i % words.length];
    let n = 0;
    let dir = 1;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      n += dir;
      setText(word.slice(0, n));
      if (dir === 1 && n === word.length) { dir = -1; timer = setTimeout(tick, 1600); return; }
      if (dir === -1 && n === 0) { setI((x) => x + 1); return; }
      timer = setTimeout(tick, dir === 1 ? 55 : 28);
    };
    timer = setTimeout(tick, 350);
    return () => clearTimeout(timer);
  }, [i, words, reduced]);
  return reduced ? words[0] ?? '' : text;
}

export function usePrefersReducedMotion() {
  const [r, setR] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const on = () => setR(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return r;
}
