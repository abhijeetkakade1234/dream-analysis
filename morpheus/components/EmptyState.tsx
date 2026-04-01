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
    <div className="flex min-h-[34vh] w-full flex-col items-center justify-center gap-4 px-2 text-center">
      <div className="h-12 w-12 rounded-full border border-[var(--border)] bg-[var(--accent-soft)]" />
      <h2 className="text-3xl italic md:text-4xl">What did you dream?</h2>
      <p className="max-w-3xl text-base text-[var(--ink-dim)]">
        Describe your dream in as much detail as you remember. Include symbols,
        emotions, people, and places. Morpheus will interpret it through a
        Jungian lens.
      </p>
      <div className="mt-2 flex w-full max-w-4xl flex-wrap items-center justify-center gap-2">
        {SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => onPickPrompt(suggestion)}
            className="mono rounded-full border border-[var(--border)] bg-transparent px-3 py-1.5 text-[10px] uppercase tracking-[0.08em] text-[var(--ink-dim)] transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
          >
            * {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
