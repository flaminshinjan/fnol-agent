"use client";

import type { FNOLReport as FNOLReportType } from "@/lib/types";
import SeverityBadge from "./SeverityBadge";
import FraudRiskBadge from "./FraudRiskBadge";
import { AlertTriangle, Check } from "lucide-react";

interface FNOLReportProps {
  report: FNOLReportType;
  claimId: string;
  timestamp: string;
  onDownloadReport: () => void;
  onStartNewClaim: () => void;
}

function formatCurrency(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

export default function FNOLReport({
  report,
  claimId,
  timestamp,
  onDownloadReport,
  onStartNewClaim,
}: FNOLReportProps) {
  return (
    <div className="space-y-6 animate-fade-slide-up">
      {/* Top row */}
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <p className="font-mono-clinical text-xs text-[var(--text-muted)] uppercase tracking-wider">
            Claim ID
          </p>
          <p className="font-mono-clinical text-lg font-num">{claimId}</p>
        </div>
        <div>
          <p className="font-mono-clinical text-xs text-[var(--text-muted)] uppercase tracking-wider">
            Timestamp
          </p>
          <p className="font-mono-clinical text-sm font-num">{timestamp}</p>
        </div>
        <SeverityBadge severity={report.severity} />
        <FraudRiskBadge risk={report.fraud_risk} />
      </div>

      {/* Middle section */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card-glow p-5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)]">
          <h4 className="font-mono-clinical text-xs uppercase tracking-wider text-[var(--text-muted)] mb-3">
            Claim Summary
          </h4>
          <p className="text-sm text-[var(--text-primary)]">{report.summary}</p>
        </div>

        <div className="card-glow p-5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)]">
          <h4 className="font-mono-clinical text-xs uppercase tracking-wider text-[var(--text-muted)] mb-3">
            Estimated Settlement Range
          </h4>
          <div className="flex items-center gap-4">
            <span className="font-mono-clinical text-lg font-num text-[var(--accent-primary)]">
              {formatCurrency(report.estimated_range.min)}
            </span>
            <div className="flex-1 h-2 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-success)]"
                style={{ width: "100%" }}
              />
            </div>
            <span className="font-mono-clinical text-lg font-num text-[var(--accent-primary)]">
              {formatCurrency(report.estimated_range.max)}
            </span>
          </div>
        </div>
      </div>

      {/* Fraud signals */}
      <div className="card-glow p-5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)]">
        <h4 className="font-mono-clinical text-xs uppercase tracking-wider text-[var(--text-muted)] mb-3">
          Fraud Signals
        </h4>
        {report.fraud_signals.length > 0 ? (
          <ul className="space-y-2">
            {report.fraud_signals.map((signal, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-[var(--accent-warn)]"
              >
                <AlertTriangle className="h-4 w-4 flex-shrink-0 text-[var(--accent-warn)]" />
                {signal}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-[var(--accent-success)] flex items-center gap-2">
            <Check className="h-4 w-4 flex-shrink-0" />
            No anomalies detected
          </p>
        )}
      </div>

      {/* Recommended next steps */}
      <div className="card-glow p-5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)]">
        <h4 className="font-mono-clinical text-xs uppercase tracking-wider text-[var(--text-muted)] mb-4">
          Recommended Next Steps
        </h4>
        <ol className="space-y-3">
          {report.recommended_next_steps.map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded border border-[var(--border)] flex items-center justify-center font-mono-clinical text-xs text-[var(--text-muted)]">
                {i + 1}
              </span>
              <span className="text-sm text-[var(--text-primary)]">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-4 pt-4">
        <button
          onClick={onDownloadReport}
          className="px-5 py-2.5 rounded-lg border border-[var(--accent-primary)] bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] font-mono-clinical text-sm hover:bg-[var(--accent-primary)]/20 transition-colors"
        >
          Download Report (PDF)
        </button>
        <button
          onClick={onStartNewClaim}
          className="px-5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-mono-clinical text-sm hover:bg-[var(--bg-elevated)] transition-colors"
        >
          Start New Claim
        </button>
      </div>
    </div>
  );
}
