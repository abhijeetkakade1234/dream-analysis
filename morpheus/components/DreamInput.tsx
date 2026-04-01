"use client";

import { useState } from "react";

interface DreamInputProps {
  onSend: (value: string) => Promise<void>;
  isLoading: boolean;
}

export function DreamInput({ onSend, isLoading }: DreamInputProps) {
  const [value, setValue] = useState("");

  async function submitCurrentValue() {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;
    setValue("");
    await onSend(trimmed);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitCurrentValue();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={async (event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            await submitCurrentValue();
          }
        }}
        placeholder="Describe your dream..."
        className="min-h-24 rounded-2xl border border-[var(--border)] bg-[var(--bg-input)] p-3 text-base outline-none ring-[var(--accent)] placeholder:text-[var(--ink-ghost)] focus:ring-2"
      />
      <div className="flex items-center justify-between gap-3">
        <p className="mono text-[9px] uppercase tracking-[0.12em] text-[var(--ink-ghost)]">
          Enter to send · Shift+Enter for new line
        </p>
        <button
          type="submit"
          disabled={isLoading || !value.trim()}
          className="mono rounded-lg border border-[var(--border-glow)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--accent)] transition hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Analyzing..." : "Send"}
        </button>
      </div>
    </form>
  );
}
