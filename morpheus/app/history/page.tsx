"use client";

import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";
import { getOrCreateLocalSessionId } from "@/lib/session";
import type { Dream } from "@/types/dream";

const fetcher = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to load history");
  return (await response.json()) as { dreams: Dream[] };
};

export default function HistoryPage() {
  const [sessionId] = useState(() => {
    if (typeof window === "undefined") return "";
    return getOrCreateLocalSessionId();
  });

  const endpoint = sessionId
    ? `/api/dreams?sessionId=${encodeURIComponent(sessionId)}`
    : null;
  const { data, error, isLoading } = useSWR(endpoint, fetcher);
  const dreams = data?.dreams ?? [];

  return (
    <div className="morpheus-space relative min-h-screen overflow-hidden px-5 py-8 md:px-8 md:py-10">
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-5">
        <header className="glass-panel rounded-2xl px-6 py-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-dim)]">
                MORPHEUS
              </p>
              <h1 className="text-4xl">Dream History</h1>
            </div>
            <Link
              href="/chat"
              className="mono rounded-md border border-[var(--border)] px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-[var(--ink-dim)] transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
            >
              New Session
            </Link>
          </div>
        </header>

        {isLoading ? (
          <p className="mono text-xs uppercase tracking-[0.1em] text-[var(--ink-dim)]">
            Loading dreams...
          </p>
        ) : null}
        {error ? (
          <p className="mono text-xs uppercase tracking-[0.1em] text-red-400">
            {String(error)}
          </p>
        ) : null}
        {!isLoading && dreams.length === 0 ? (
          <div className="glass-panel rounded-2xl p-6">
            <p className="text-[var(--ink-dim)]">
              No saved dreams yet. Analyze a dream in chat, then it will appear
              here.
            </p>
          </div>
        ) : null}

        <ul className="space-y-3">
          {dreams.map((dream) => (
            <li key={dream.id} className="glass-panel rounded-2xl p-5">
              <p className="mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-ghost)]">
                {new Date(dream.created_at).toLocaleString()}
              </p>
              <p className="mt-3 text-xl">{dream.dream_text}</p>
              <p className="mt-3 text-[var(--ink-dim)]">{dream.analysis_text}</p>
              {dream.archetypes.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {dream.archetypes.map((tag) => (
                    <span
                      key={`${dream.id}-${tag}`}
                      className="mono rounded-full border border-[var(--border)] bg-[var(--gold-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.1em] text-[var(--gold)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
