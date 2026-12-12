import type { ProjectStatus } from '../types';
import { settings } from '../data';

const tone: Record<ProjectStatus, string> = {
  completed: 'border-emerald-500/50 text-emerald-400',
  'in-progress': 'border-amber-500/50 text-amber-400',
  prototype: 'border-accent/50 text-accent',
  research: 'border-violet-400/50 text-violet-400',
  planned: 'border-line text-muted',
};

export function StatusBadge({ status }: { status?: ProjectStatus | null }) {
  if (!status) return null;
  return <span className={`rounded border px-2 py-0.5 text-xs font-semibold ${tone[status]}`}>{settings.projectStatuses[status] ?? status}</span>;
}
