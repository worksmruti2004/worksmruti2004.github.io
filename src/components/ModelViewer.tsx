import { createElement, useEffect, useRef, useState } from 'react';
import { asset } from '../utils';

/** Lazy 3D preview. The (large) model-viewer library is only fetched once the block scrolls into view. GLB only. */
export function ModelViewer({ src, alt }: { src: string; alt?: string | null }) {
  const holder = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import('@google/model-viewer').then(() => setReady(true)).catch(() => setError(true));
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={holder} className="panel flex h-80 items-center justify-center overflow-hidden">
      {error ? <p className="text-sm text-muted">3D preview could not be loaded.</p>
        : ready ? createElement('model-viewer', { src: asset(src), alt: alt ?? '3D model', 'camera-controls': true, 'auto-rotate': true, style: { width: '100%', height: '100%' } })
        : <p className="text-sm text-muted">Loading 3D preview…</p>}
    </div>
  );
}
