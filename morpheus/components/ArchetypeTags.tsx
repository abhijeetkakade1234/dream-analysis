interface ArchetypeTagsProps {
  items: string[];
}

export function ArchetypeTags({ items }: ArchetypeTagsProps) {
  if (!items.length) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="mono rounded-full border border-[var(--border)] bg-[var(--gold-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.1em] text-[var(--gold)]"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
