"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFNOL } from "@/context/FNOLContext";
import FNOLReport from "@/components/FNOLReport";
import ProgressTracker from "@/components/ProgressTracker";

function generateClaimId(): string {
  const uuid = crypto.randomUUID?.() || "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
  return `CLM-${uuid.slice(0, 8).toUpperCase()}`;
}

export default function ReportPage() {
  const router = useRouter();
  const { messages, reportData, setReportData, resetSession } = useFNOL();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [claimId] = useState(() => generateClaimId());
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // If we already have report data, we're done
    if (reportData) return;

    // Need to run analysis
    if (messages.length < 2) {
      router.replace("/");
      return;
    }

    const runAnalysis = async () => {
      setIsAnalyzing(true);
      setAnalysisError(null);
      setProgress(10);

      try {
        // Simulate progress for UX
        const progressInterval = setInterval(() => {
          setProgress((p) => Math.min(p + 8, 90));
        }, 300);

        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: messages.map((m) => ({ role: m.role, content: m.content })),
          }),
        });

        clearInterval(progressInterval);
        setProgress(100);

        if (!response.ok) {
          const err = await response.json().catch(() => ({}));
          throw new Error(err.error || "Analysis failed");
        }

        const report = await response.json();
        setReportData(report);
      } catch (err) {
        setAnalysisError(err instanceof Error ? err.message : "Analysis failed");
      } finally {
        setIsAnalyzing(false);
      }
    };

    runAnalysis();
  }, [messages, reportData, setReportData, router]);

  const handleStartNewClaim = () => {
    resetSession();
    router.replace("/");
  };

  const handleDownloadReport = () => {
    // Placeholder - would generate PDF
    alert("PDF download coming soon. Report data is ready.");
  };

  // Loading / analyzing state
  if (isAnalyzing || (!reportData && !analysisError)) {
    return (
      <div className="min-h-screen flex flex-col">
        <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-surface)]">
          <h1 className="font-mono-clinical text-lg">FNOL AGENT v1.0</h1>
          <div className="flex items-center gap-2">
            <span className="status-dot w-2 h-2 rounded-full bg-[var(--accent-success)]" />
            <span className="text-xs text-[var(--text-muted)]">Online</span>
          </div>
        </header>
        <main className="flex-1 flex flex-col items-center justify-center p-8">
          <p className="font-mono-clinical text-xl text-[var(--text-primary)] mb-6 animate-pulse">
            ARIA is analyzing your claim...
          </p>
          <div className="w-full max-w-md h-2 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </main>
      </div>
    );
  }

  // Error state
  if (analysisError) {
    return (
      <div className="min-h-screen flex flex-col">
        <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-surface)]">
          <h1 className="font-mono-clinical text-lg">FNOL AGENT v1.0</h1>
        </header>
        <main className="flex-1 flex flex-col items-center justify-center p-8">
          <p className="text-[var(--accent-danger)] mb-4">{analysisError}</p>
          <button
            onClick={() => router.replace("/claim")}
            className="px-5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-mono-clinical text-sm hover:bg-[var(--bg-elevated)]"
          >
            Back to Chat
          </button>
        </main>
      </div>
    );
  }

  // Report display
  if (!reportData) return null;

  const timestamp = new Date().toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <aside className="hidden md:flex w-[35%] flex-col border-r border-[var(--border)] bg-[var(--bg-surface)] p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-mono-clinical text-lg">FNOL AGENT v1.0</h1>
          <div className="flex items-center gap-2">
            <span className="status-dot w-2 h-2 rounded-full bg-[var(--accent-success)]" />
            <span className="text-xs text-[var(--text-muted)]">Online</span>
          </div>
        </div>
        <ProgressTracker currentStep="report" />
      </aside>

      {/* Right panel - Report */}
      <main className="flex-1 overflow-y-auto p-6 md:p-12">
        <header className="md:hidden flex items-center justify-between mb-6">
          <h1 className="font-mono-clinical text-base">FNOL AGENT v1.0</h1>
        </header>
        <FNOLReport
          report={reportData}
          claimId={claimId}
          timestamp={timestamp}
          onDownloadReport={handleDownloadReport}
          onStartNewClaim={handleStartNewClaim}
        />
      </main>
    </div>
  );
}
