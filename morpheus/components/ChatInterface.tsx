"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArchetypeTags } from "@/components/ArchetypeTags";
import { DreamInput } from "@/components/DreamInput";
import { EmptyState } from "@/components/EmptyState";
import { MessageBubble } from "@/components/MessageBubble";
import { TypingIndicator } from "@/components/TypingIndicator";
import { getOrCreateLocalSessionId } from "@/lib/session";
import { createClient } from "@/lib/supabase";
import type { AnalysisResponse, ChatMessage } from "@/types/dream";

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [latestArchetypes, setLatestArchetypes] = useState<string[]>([]);
  const [dateLabel, setDateLabel] = useState("");

  useEffect(() => {
    setSessionId(getOrCreateLocalSessionId());
    const supabase = createClient();
    if (supabase) {
      supabase.auth.getUser().then(({ data }) => {
        setUserId(data.user?.id ?? null);
      });
    }

    setDateLabel(
      new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date()),
    );
  }, []);

  async function sendDream(dreamText: string) {
    setIsLoading(true);
    setError(null);
    const activeSessionId = sessionId || getOrCreateLocalSessionId();
    if (!sessionId) setSessionId(activeSessionId);

    const nextMessages = [
      ...messages,
      { role: "user" as const, content: dreamText },
    ];
    setMessages(nextMessages);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (!response.ok) throw new Error("Failed to analyze dream");
      const analysis = (await response.json()) as AnalysisResponse;

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: analysis.prose || "No analysis returned." },
      ]);
      setLatestArchetypes(analysis.archetypes ?? []);

      await fetch("/api/dreams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dreamText,
          analysisText: analysis.prose,
          archetypes: analysis.archetypes ?? [],
          symbols: analysis.symbols ?? [],
          mood: analysis.mood ?? "",
          sessionId: activeSessionId,
        }),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }

  const hasMessages = useMemo(() => messages.length > 0, [messages.length]);

  return (
    <div className="morpheus-space relative min-h-screen overflow-hidden">
      <main className="relative z-10 mx-auto flex h-screen w-full max-w-5xl flex-col">
        <header className="glass-panel flex items-center justify-between border-x border-t border-[var(--border)] px-6 py-5">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full border border-[var(--border)] bg-[var(--accent-soft)]" />
              <div>
                <p className="text-[24px] leading-none">Morpheus</p>
                <p className="mono mt-1 text-[10px] uppercase tracking-[0.2em] text-[var(--ink-dim)]">
                  Dream Analysis
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMessages([]);
                setLatestArchetypes([]);
                setSessionId(getOrCreateLocalSessionId());
              }}
              className="mono rounded-md border border-[var(--border)] px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-[var(--ink-dim)] transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
            >
              New Dream
            </button>
            <Link
              href="/history"
              className="mono rounded-md border border-[var(--border)] px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-[var(--ink-dim)] transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
            >
              History
            </Link>
          </div>
        </header>

        <div className="glass-panel flex items-center gap-2 border-x border-t border-[var(--border)] px-6 py-3">
          <span className="mono rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.11em] text-[var(--accent)]">
            Jungian Analysis
          </span>
          <span className="mono rounded-full border border-[var(--border)] px-3 py-1 text-[10px] uppercase tracking-[0.11em] text-[var(--gold)]">
            Shadow Work
          </span>
          <span className="mono ml-auto text-[10px] uppercase tracking-[0.12em] text-[var(--ink-ghost)]">
            {dateLabel || "..."}
          </span>
        </div>

        <section className="glass-panel flex flex-1 flex-col border">
          <div className="flex-1 overflow-y-auto px-6 py-8">
            {!hasMessages ? (
              <EmptyState onPickPrompt={sendDream} />
            ) : (
              <div className="space-y-7">
                {messages.map((message, index) => (
                  <MessageBubble
                    key={`${message.role}-${index}`}
                    message={message}
                    timestamp={new Date().toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  />
                ))}
              </div>
            )}
            {isLoading ? (
              <div className="mt-6">
                <TypingIndicator />
              </div>
            ) : null}
          </div>

          <div className="border-t border-[var(--border)] px-6 py-4">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <ArchetypeTags items={latestArchetypes} />
              <span className="mono ml-auto text-[10px] uppercase tracking-[0.1em] text-[var(--ink-ghost)]">
                {userId ? "Auth: linked profile" : "Auth: local session mode"}
              </span>
            </div>
            <DreamInput onSend={sendDream} isLoading={isLoading} />
            {error ? (
              <p className="mono mt-3 text-xs uppercase tracking-[0.08em] text-red-400">
                {error}
              </p>
            ) : null}
            <p className="mono mt-2 text-[10px] uppercase tracking-[0.1em] text-[var(--ink-ghost)]">
              Session: {sessionId || "Generating..."}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
