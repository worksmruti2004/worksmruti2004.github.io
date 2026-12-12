import { useRef } from 'react';
import { Download, ExternalLink, Printer } from 'lucide-react';
import { settings } from '../data';
import { SectionHeading } from '../components/SectionHeading';
import { asset } from '../utils';

export function Resume() {
  const frame = useRef<HTMLIFrameElement>(null);
  if (!settings.resume.enabled) return null;
  const url = asset(settings.resume.path);
  const print = () => {
    try { frame.current?.contentWindow?.focus(); frame.current?.contentWindow?.print(); } catch { window.open(url, '_blank', 'noopener'); }
  };
  return (
    <section id="resume" aria-labelledby="resume-title" className="section pt-0 sm:pt-0">
      <SectionHeading id="resume" title="Résumé" />
      {settings.resume.isPlaceholder && <p role="note" className="mb-4 rounded border border-amber-500/50 px-4 py-2 text-sm text-amber-500">This is a placeholder file. The full résumé will replace it soon.</p>}
      <div className="mb-4 flex flex-wrap gap-3">
        <a className="btn-ghost" href={url} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4" aria-hidden="true" />View résumé</a>
        <a className="btn-primary" href={url} download={settings.resume.fileName}><Download className="h-4 w-4" aria-hidden="true" />Download résumé</a>
        {settings.resume.showPreview && <button className="btn-ghost" onClick={print}><Printer className="h-4 w-4" aria-hidden="true" />Print</button>}
      </div>
      {settings.resume.showPreview && <iframe ref={frame} title="Résumé preview" src={url} loading="lazy" className="hidden h-[70vh] w-full rounded-lg border border-line bg-white md:block" />}
    </section>
  );
}
