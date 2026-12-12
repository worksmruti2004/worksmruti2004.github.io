export function SectionHeading({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <div className="mt-3 h-px w-16 bg-accent" aria-hidden="true" />
      {intro && <p className="mt-4 text-muted">{intro}</p>}
    </div>
  );
}
