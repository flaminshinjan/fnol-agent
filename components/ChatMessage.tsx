"use client";

import type { Message } from "@/lib/types";

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""} animate-fade-slide-up`}
    >
      {!isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--accent-primary)]/20 border border-[var(--accent-primary)]/40 flex items-center justify-center font-mono-clinical text-xs font-medium text-[var(--accent-primary)]">
          AI
        </div>
      )}
      <div
        className={`max-w-[80%] px-4 py-3 rounded-lg border ${
          isUser
            ? "bg-[var(--accent-primary)]/20 border-[var(--accent-primary)]/40 text-[var(--text-primary)]"
            : "bg-[var(--bg-elevated)] border-[var(--border)]"
        }`}
      >
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
}
