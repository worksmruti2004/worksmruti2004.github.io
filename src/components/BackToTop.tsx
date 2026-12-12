import { ArrowUp } from 'lucide-react';
import { useScrolled } from '../hooks';

export function BackToTop() {
  const show = useScrolled(700);
  if (!show) return null;
  return (
    <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="glass fixed bottom-5 right-5 z-40 rounded-full p-3 text-accent transition hover:bg-accent hover:text-bg">
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
