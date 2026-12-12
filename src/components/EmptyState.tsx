export function EmptyState({ title, text }: { title: string; text?: string }) {
  return (
    <div className="panel border-dashed p-10 text-center">
      <p className="font-display text-lg font-semibold">{title}</p>
      {text && <p className="mt-2 text-sm text-muted">{text}</p>}
    </div>
  );
}
