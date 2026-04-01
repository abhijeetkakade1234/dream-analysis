import type { ChatMessage } from "@/types/dream";

interface MessageBubbleProps {
  message: ChatMessage;
  timestamp?: string;
}

export function MessageBubble({ message, timestamp }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const label = isUser ? "You" : "Morpheus";

  return (
    <div className="flex flex-col gap-2">
      <div className="mono flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-dim)]">
        <span>{label}</span>
        {timestamp ? <span className="text-[var(--ink-ghost)]">{timestamp}</span> : null}
      </div>
      <div
        className={`max-w-[92%] rounded-2xl border px-3.5 py-2.5 text-[15px] leading-relaxed md:max-w-[85%] ${
          isUser
            ? "ml-auto border-[var(--border-glow)] bg-[var(--user-bg)] text-[var(--ink)]"
            : "border-[var(--border)] bg-[var(--ai-bg)] text-[var(--ink)]"
        }`}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
}
