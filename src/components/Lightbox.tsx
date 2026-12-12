import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Maximize, X, ZoomIn } from 'lucide-react';
import { asset, youtubeId } from '../utils';

export interface LightboxItem {
  src: string;
  alt?: string | null;
  caption?: string | null;
  type?: 'image' | 'video';
  videoType?: 'mp4' | 'youtube' | null;
}

export function Lightbox({ items, index, onClose, onIndex }: { items: LightboxItem[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const [zoom, setZoom] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const item = items[index];

  const go = useCallback((d: number) => { setZoom(false); onIndex((index + d + items.length) % items.length); }, [index, items.length, onIndex]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    box.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = ''; prevFocus?.focus(); };
  }, [go, onClose]);

  if (!item) return null;
  const isVideo = item.type === 'video';

  return (
    <div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={item.alt ?? 'Media viewer'} className="fixed inset-0 z-[60] flex flex-col bg-black/90 outline-none"
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (touchX.current == null) return; const dx = e.changedTouches[0].clientX - touchX.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); touchX.current = null; }}>
      <div className="flex items-center justify-between gap-2 p-3 text-white">
        <span className="text-sm text-white/70">{index + 1} / {items.length}</span>
        <div className="flex gap-1">
          {!isVideo && <button className="rounded p-2 hover:bg-white/10" aria-label={zoom ? 'Zoom out' : 'Zoom in'} aria-pressed={zoom} onClick={() => setZoom((z) => !z)}><ZoomIn className="h-5 w-5" /></button>}
          <button className="rounded p-2 hover:bg-white/10" aria-label="Full screen" onClick={() => box.current?.requestFullscreen?.().catch(() => undefined)}><Maximize className="h-5 w-5" /></button>
          {!isVideo && <a className="rounded p-2 hover:bg-white/10" aria-label="Download image" href={asset(item.src)} download><Download className="h-5 w-5" /></a>}
          <button className="rounded p-2 hover:bg-white/10" aria-label="Close" onClick={onClose}><X className="h-5 w-5" /></button>
        </div>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto px-12">
        {items.length > 1 && <button aria-label="Previous" className="absolute left-2 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" onClick={() => go(-1)}><ChevronLeft className="h-6 w-6" /></button>}
        {isVideo ? (
          item.videoType === 'youtube' ? (
            <iframe title={item.alt ?? 'Video'} className="aspect-video w-full max-w-4xl" src={`https://www.youtube-nocookie.com/embed/${youtubeId(item.src)}`} allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen />
          ) : (
            <video className="max-h-full max-w-full" controls src={asset(item.src)} />
          )
        ) : (
          <img src={asset(item.src)} alt={item.alt ?? ''} onClick={() => setZoom((z) => !z)} className={`select-none transition-transform ${zoom ? 'max-w-none cursor-zoom-out scale-[1.8]' : 'max-h-full max-w-full cursor-zoom-in object-contain'}`} />
        )}
        {items.length > 1 && <button aria-label="Next" className="absolute right-2 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" onClick={() => go(1)}><ChevronRight className="h-6 w-6" /></button>}
      </div>
      {item.caption && <p className="p-3 text-center text-sm text-white/80">{item.caption}</p>}
    </div>
  );
}
