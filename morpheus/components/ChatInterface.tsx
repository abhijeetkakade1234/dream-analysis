"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArchetypeTags } from "@/components/ArchetypeTags";
import { DreamInput } from "@/components/DreamInput";
import { EmptyState } from "@/components/EmptyState";
import { MessageBubble } from "@/components/MessageBubble";
import { TypingIndicator } from "@/components/TypingIndicator";
import {
  addSessionId,
  getLocalSessionIds,
  getOrCreateLocalSessionId,
} from "@/lib/session";
import { createClient } from "@/lib/supabase";
import type { AnalysisResponse, ChatMessage } from "@/types/dream";

interface SessionSummary {
  id: string;
  title: string;
  lastMessageAt: string;
}

interface SessionDream {
  dream_text: string;
  analysis_text: string | null;
  archetypes: string[];
}

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingSessions, setIsLoadingSessions] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState("");
  const [latestArchetypes, setLatestArchetypes] = useState<string[]>([]);
  const [dateLabel, setDateLabel] = useState("...");
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const endRef = useRef<HTMLDivElement | null>(null);

  async function refreshSessions() {
    setIsLoadingSessions(true);
    try {
      const ids = getLocalSessionIds();
      const query = ids.length ? `?ids=${encodeURIComponent(ids.join(","))}` : "";
      const response = await fetch(`/api/sessions${query}`);
      if (!response.ok) throw new Error("Failed to load sessions");
      const payload = (await response.json()) as { sessions: SessionSummary[] };
      setSessions(payload.sessions ?? []);
    } catch {
      setSessions([]);
    } finally {
      setIsLoadingSessions(false);
    }
  }

  useEffect(() => {
    const activeId = getOrCreateLocalSessionId();
    setSessionId(activeId);
    addSessionId(activeId);

    const supabase = createClient();
    if (supabase) {
      supabase.auth.getUser();
    }

    setDateLabel(
      new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "2-digit",
        year: "numeric",
      }).format(new Date()),
    );

    refreshSessions();
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading]);

  async function loadSession(targetSessionId: string) {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/sessions/${targetSessionId}`);
      if (!response.ok) throw new Error("Failed to load selected session");
      const payload = (await response.json()) as { dreams: SessionDream[] };
      const loadedMessages: ChatMessage[] = [];

      for (const dream of payload.dreams ?? []) {
        loadedMessages.push({ role: "user", content: dream.dream_text });
        if (dream.analysis_text) {
          loadedMessages.push({ role: "assistant", content: dream.analysis_text });
        }
      }

      setMessages(loadedMessages);
      setSessionId(targetSessionId);
      addSessionId(targetSessionId);

      const lastDream = payload.dreams?.[payload.dreams.length - 1];
      setLatestArchetypes(lastDream?.archetypes ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }

  async function sendDream(dreamText: string) {
    setIsLoading(true);
    setError(null);
    const activeSessionId = sessionId || getOrCreateLocalSessionId();
    if (!sessionId) setSessionId(activeSessionId);

    const nextMessages = [...messages, { role: "user" as const, content: dreamText }];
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

      addSessionId(activeSessionId);
      await refreshSessions();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }

  const hasMessages = useMemo(() => messages.length > 0, [messages.length]);

  return (
    <div className="morpheus-space min-h-screen pb-28 text-[var(--ink)]">
      <header className="fixed top-0 z-50 flex w-full items-center justify-between border-b border-[var(--border)] bg-[#131319]/80 px-5 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <span className="text-lg italic">Morpheus</span>
        </div>
        <nav className="mono hidden gap-8 text-xs uppercase tracking-[0.14em] md:flex">
          <Link className="text-[#cac4d4] hover:text-[var(--accent)]" href="/history">
            History
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <button
            className="mono rounded-lg bg-[var(--accent)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#3c1989]"
            type="button"
            onClick={() => {
              const newId = crypto.randomUUID();
              setSessionId(newId);
              setMessages([]);
              setLatestArchetypes([]);
              addSessionId(newId);
              window.localStorage.setItem("morpheus_session_id", newId);
              refreshSessions();
            }}
          >
            Start Session
          </button>
        </div>
      </header>

      <aside className="fixed left-0 top-0 hidden h-full w-56 border-r border-[var(--border)] bg-[#0e0e14]/90 pt-22 lg:flex lg:flex-col">
        <div className="px-6">
          <h2 className="text-base italic text-[#dfc47a]">Dreamer</h2>
          <p className="mono text-[10px] uppercase tracking-[0.2em] text-[#cac4d4]">
            Level 4 Initiate
          </p>
        </div>

        <div className="mt-6 px-2">
          <p className="mono px-3 text-[10px] uppercase tracking-[0.14em] text-[#948e9d]">
            Sessions
          </p>
        </div>

        <nav className="mt-2 space-y-1 overflow-y-auto px-2">
          {sessions.map((session) => (
            <button
              key={session.id}
              type="button"
              onClick={() => loadSession(session.id)}
              className={`w-full rounded-lg px-3 py-2 text-left transition ${
                session.id === sessionId
                  ? "bg-[#2a2930] text-[var(--accent)]"
                  : "text-[#cac4d4] hover:bg-[#1b1b21]"
              }`}
            >
              <p className="truncate text-[13px]">{session.title || "Untitled session"}</p>
              <p className="mono mt-1 text-[9px] uppercase tracking-[0.08em] text-[#948e9d]">
                {new Date(session.lastMessageAt).toLocaleDateString("en-US")}
              </p>
            </button>
          ))}
          {isLoadingSessions ? (
            <p className="mono px-3 py-2 text-[10px] uppercase tracking-[0.08em] text-[#948e9d]">
              Loading...
            </p>
          ) : null}
          {!isLoadingSessions && sessions.length === 0 ? (
            <p className="mono px-3 py-2 text-[10px] uppercase tracking-[0.08em] text-[#948e9d]">
              No sessions yet
            </p>
          ) : null}
        </nav>
      </aside>

      <main className="pt-[66px] lg:ml-56">
        <div className="sticky top-[58px] z-30 flex items-center justify-between border-b border-[var(--border)] bg-[#131319]/70 px-6 py-2.5 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="mono rounded-full bg-[#574504] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.13em] text-[#cdb36a]">
              Jungian Analysis
            </span>
            <span className="mono px-3 py-1 text-[10px] uppercase tracking-[0.13em] text-[#cac4d4]">
              Shadow Work
            </span>
          </div>
          <span className="mono text-[10px] uppercase tracking-[0.14em] text-[#948e9d]">
            {dateLabel}
          </span>
        </div>

        <section className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-8">
          {!hasMessages ? (
            <div className="glass-panel rounded-2xl border border-[var(--border)] p-4">
              <EmptyState onPickPrompt={sendDream} />
            </div>
          ) : (
            messages.map((message, index) => (
              <MessageBubble key={`${message.role}-${index}`} message={message} />
            ))
          )}
          {isLoading ? <TypingIndicator /> : null}
          {error ? (
            <p className="mono text-xs uppercase tracking-[0.1em] text-red-400">{error}</p>
          ) : null}
          <div ref={endRef} />
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-t from-[#0e0e14] via-[#0e0e14] to-transparent p-4 lg:left-56">
        <div className="mx-auto max-w-4xl">
          <div className="glass-panel rounded-2xl border border-[var(--border)] p-2.5">
            <ArchetypeTags items={latestArchetypes} />
            <div className="mt-2">
              <DreamInput onSend={sendDream} isLoading={isLoading} />
            </div>
            <p className="mono mt-2 text-[9px] uppercase tracking-[0.12em] text-[#948e9d]">
              Session: {sessionId || "..."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
