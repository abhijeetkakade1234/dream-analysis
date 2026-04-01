interface EmptyStateProps {
  onPickPrompt: (value: string) => Promise<void>;
}

const SUGGESTIONS = [
  "I was flying over an ocean but could not reach the shore...",
  "I was being chased through a dark forest by something I could not see...",
  "I met a stranger who felt deeply familiar, like I had known them forever...",
  "I was in my childhood home but all the rooms were wrong...",
];

export function EmptyState({ onPickPrompt }: EmptyStateProps) {
  return (
    <div className="flex min-h-[45vh] flex-col items-center justify-center gap-5 px-4 text-center">
      <div className="h-16 w-16 rounded-full border border-[var(--border)] bg-[var(--accent-soft)]" />
      <h2 className="text-4xl italic md:text-5xl">What did you dream?</h2>
      <p className="max-w-xl text-[var(--ink-dim)]">
        Describe your dream in as much detail as you remember. Include symbols,
        emotions, people, and places. Morpheus will interpret it through a
        Jungian lens.
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        {SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => onPickPrompt(suggestion)}
            className="mono rounded-full border border-[var(--border)] bg-transparent px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-[var(--ink-dim)] transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
          >
            ✦ {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
