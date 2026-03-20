"use client";

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 p-4 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] w-fit">
      <div className="flex gap-1">
        <span
          className="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-bounce"
          style={{ animationDelay: "0ms", animationDuration: "0.6s" }}
        />
        <span
          className="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-bounce"
          style={{ animationDelay: "150ms", animationDuration: "0.6s" }}
        />
        <span
          className="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-bounce"
          style={{ animationDelay: "300ms", animationDuration: "0.6s" }}
        />
      </div>
    </div>
  );
}
