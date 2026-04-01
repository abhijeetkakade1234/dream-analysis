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

export function HistoryArchive() {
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
    <div className="morpheus-space min-h-screen px-6 pb-20 pt-24 text-[var(--ink)] lg:ml-64">
      <div className="mx-auto max-w-[820px]">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h1 className="text-[34px] leading-tight">Dream Archive</h1>
            <p className="text-lg italic text-[#cac4d4]">
              Recollections from the unconscious vault.
            </p>
          </div>
          <Link
            href="/chat"
            className="mono rounded-lg bg-[var(--accent)] px-8 py-3 text-sm font-bold uppercase tracking-[0.1em] text-[#381385]"
          >
            New Session
          </Link>
        </div>

        <div className="glass-panel sticky top-[88px] z-30 mb-10 rounded-xl border border-[var(--border)] p-2">
          <div className="grid gap-2 md:grid-cols-[1fr_auto_auto_auto]">
            <input
              placeholder="Search dreams..."
              className="rounded-lg bg-[#0e0e14] px-4 py-3 text-sm outline-none"
            />
            <button className="mono rounded-lg bg-[#2a2930] px-4 py-3 text-xs uppercase tracking-[0.1em] text-[#cac4d4]">
              All Archetypes
            </button>
            <button className="mono rounded-lg bg-[#2a2930] px-4 py-3 text-xs uppercase tracking-[0.1em] text-[#cac4d4]">
              All Moods
            </button>
            <button className="mono rounded-lg bg-[#2a2930] px-4 py-3 text-xs uppercase tracking-[0.1em] text-[#cac4d4]">
              Any Date
            </button>
          </div>
        </div>

        {isLoading ? <p className="text-[#cac4d4]">Loading...</p> : null}
        {error ? <p className="text-red-400">{String(error)}</p> : null}

        <div className="flex flex-col gap-4">
          {dreams.map((dream, index) => (
            <article
              key={dream.id}
              className={`glass-panel rounded-xl border border-[var(--border)] p-6 ${
                index % 2 === 0 ? "border-l-[3px] border-l-[var(--accent)]" : "border-l-[3px] border-l-[#dfc47a]"
              }`}
            >
              <p className="mono text-[10px] uppercase tracking-[0.16em] text-[#948e9d]">
                {new Date(dream.created_at).toLocaleString("en-US")}
              </p>
              <h3 className="mt-2 text-lg italic text-[var(--accent)]">
                {dream.dream_text}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#cac4d4]">
                {dream.analysis_text}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {dream.archetypes.map((tag) => (
                  <span
                    key={`${dream.id}-${tag}`}
                    className="mono rounded-full bg-[#574504] px-3 py-1 text-[10px] uppercase tracking-[0.08em] text-[#cdb36a]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {!isLoading && dreams.length === 0 ? (
          <div className="glass-panel mt-10 rounded-xl border border-[var(--border)] p-10 text-center">
            <h2 className="text-2xl italic">Your archive is waiting.</h2>
            <p className="mt-3 text-[#cac4d4]">
              Begin your first session and your dream records will appear here.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
