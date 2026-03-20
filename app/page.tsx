"use client";

import Link from "next/link";
import { ShieldCheck, MessageSquare, FileCheck, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-surface)]">
        <h1 className="font-mono-clinical text-lg">FNOL.AI</h1>
        <Link
          href="/start"
          className="px-5 py-2.5 rounded-lg bg-[var(--accent-primary)] text-white font-mono-clinical text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Try now
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-3xl text-center">
          <h2 className="font-mono-clinical text-3xl md:text-4xl lg:text-5xl text-[var(--text-primary)] mb-4 font-medium tracking-tight">
            AI-powered claim intake in minutes
          </h2>
          <p className="text-lg text-[var(--text-muted)] mb-12 max-w-2xl mx-auto">
            Report incidents through a conversational AI agent. ARIA guides you through the process, extracts structured data, and generates your FNOL report.
          </p>
          <Link
            href="/start"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-[var(--accent-primary)] text-white font-mono-clinical text-base font-medium hover:opacity-90 transition-opacity"
          >
            Get started
            <Zap className="h-4 w-4" />
          </Link>

          <div className="grid sm:grid-cols-3 gap-8 mt-20 text-left">
            <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
              <div className="w-10 h-10 rounded-lg bg-[var(--accent-primary)]/10 flex items-center justify-center mb-4 text-[var(--accent-primary)]">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="font-mono-clinical font-medium text-[var(--text-primary)] mb-2">Conversational intake</h3>
              <p className="text-sm text-[var(--text-muted)]">
                Answer a few questions in plain language. No lengthy forms.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
              <div className="w-10 h-10 rounded-lg bg-[var(--accent-primary)]/10 flex items-center justify-center mb-4 text-[var(--accent-primary)]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-mono-clinical font-medium text-[var(--text-primary)] mb-2">Risk analysis</h3>
              <p className="text-sm text-[var(--text-muted)]">
                Fraud signals, severity classification, and settlement estimates.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
              <div className="w-10 h-10 rounded-lg bg-[var(--accent-primary)]/10 flex items-center justify-center mb-4 text-[var(--accent-primary)]">
                <FileCheck className="h-5 w-5" />
              </div>
              <h3 className="font-mono-clinical font-medium text-[var(--text-primary)] mb-2">Report ready</h3>
              <p className="text-sm text-[var(--text-muted)]">
                Structured FNOL report with recommended next steps.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
