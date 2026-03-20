"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useFNOL } from "@/context/FNOLContext";
import ChatMessage from "@/components/ChatMessage";
import TypingIndicator from "@/components/TypingIndicator";
import ProgressTracker from "@/components/ProgressTracker";
import type { Message } from "@/lib/types";

const REPORT_TRIGGER = "Generating your FNOL report";

export default function ClaimPage() {
  const router = useRouter();
  const { claimType, messages, addMessage } = useFNOL();
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");
  const [showAnalysis, setShowAnalysis] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasStartedRef = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingContent]);

  useEffect(() => {
    if (!claimType) {
      router.replace("/");
      return;
    }
    // Auto-start: send initial trigger to get ARIA's first message
    if (messages.length === 0 && !hasStartedRef.current) {
      hasStartedRef.current = true;
      sendMessage("I'm ready to begin.");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional: only run when claimType or messages.length changes
  }, [claimType, router, messages.length]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || !claimType || isStreaming) return;

    const userMessage: Message = {
      id: crypto.randomUUID?.() || `user-${Date.now()}`,
      role: "user",
      content: text.trim(),
    };
    addMessage(userMessage);
    setInput("");
    setIsStreaming(true);
    setStreamingContent("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          claimType,
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("Chat request failed");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");
          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.type === "text") {
                  fullContent += data.content;
                  setStreamingContent(fullContent);
                } else if (data.type === "error") {
                  throw new Error(data.error);
                } else if (data.type === "done") {
                  // Stream complete
                }
              } catch (e) {
                if (e instanceof SyntaxError) continue;
                throw e;
              }
            }
          }
        }
      }

      const assistantMessage: Message = {
        id: crypto.randomUUID?.() || `assistant-${Date.now()}`,
        role: "assistant",
        content: fullContent,
      };
      addMessage(assistantMessage);
      setStreamingContent("");

      // Check if we should trigger analysis
      if (fullContent.includes(REPORT_TRIGGER)) {
        setShowAnalysis(true);
        router.push("/report");
      }
    } catch (err) {
      addMessage({
        id: `error-${Date.now()}`,
        role: "assistant",
        content: `Sorry, something went wrong: ${err instanceof Error ? err.message : "Unknown error"}. Please try again.`,
      });
    } finally {
      setIsStreaming(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  if (!claimType) {
    return null;
  }

  const claimTypeLabel =
    claimType === "auto"
      ? "Auto Accident"
      : claimType === "property"
        ? "Property Damage"
        : claimType === "health"
          ? "Health / Injury"
          : "Other";

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Top bar - mobile */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-surface)]">
        <h1 className="font-mono-clinical text-base">FNOL AGENT v1.0</h1>
        <div className="flex items-center gap-2">
          <span className="status-dot w-2 h-2 rounded-full bg-[var(--accent-success)]" />
          <span className="text-xs text-[var(--text-muted)]">Online</span>
        </div>
      </header>

      {/* Left panel */}
      <aside className="w-full md:w-[35%] border-b md:border-b-0 md:border-r border-[var(--border)] bg-[var(--bg-surface)] p-6 flex flex-col">
        <div className="hidden md:flex items-center justify-between mb-6">
          <h1 className="font-mono-clinical text-lg">FNOL AGENT v1.0</h1>
          <div className="flex items-center gap-2">
            <span className="status-dot w-2 h-2 rounded-full bg-[var(--accent-success)]" />
            <span className="text-xs text-[var(--text-muted)]">Online</span>
          </div>
        </div>
        <div className="mb-6">
          <p className="font-mono-clinical text-xs text-[var(--text-muted)] uppercase tracking-wider">
            Claim Type
          </p>
          <p className="font-mono-clinical text-sm text-[var(--text-primary)]">
            {claimTypeLabel}
          </p>
        </div>
        <ProgressTracker
          currentStep={showAnalysis ? "analysis" : "intake"}
        />
      </aside>

      {/* Right panel - Chat */}
      <main className="flex-1 flex flex-col min-h-0 md:min-h-screen">
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          {messages.map((m) => (
            <ChatMessage key={m.id} message={m} />
          ))}
          {streamingContent && (
            <div className="flex gap-3 animate-fade-slide-up">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--accent-primary)]/20 border border-[var(--accent-primary)]/40 flex items-center justify-center font-mono-clinical text-xs font-medium text-[var(--accent-primary)]">
                AI
              </div>
              <div className="max-w-[80%] px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]">
                <p className="text-sm whitespace-pre-wrap">{streamingContent}</p>
              </div>
            </div>
          )}
          {isStreaming && !streamingContent && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-4 md:p-6 border-t border-[var(--border)] bg-[var(--bg-surface)]"
        >
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your response..."
              disabled={isStreaming}
              className="flex-1 px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--bg-base)] text-[var(--text-primary)] placeholder-[var(--text-muted)] font-mono-clinical text-sm focus:outline-none focus:border-[var(--accent-primary)]/50 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isStreaming || !input.trim()}
              className="px-6 py-3 rounded-lg bg-[var(--accent-primary)] text-[var(--bg-base)] font-mono-clinical text-sm font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            >
              Send
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
