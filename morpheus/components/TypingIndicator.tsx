export function TypingIndicator() {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--ai-bg)] px-3 py-2">
      <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--ink-dim)] [animation-delay:-250ms]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--ink-dim)] [animation-delay:-120ms]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--ink-dim)]" />
    </div>
  );
}
