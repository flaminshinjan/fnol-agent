"use client";

type FraudRisk = "LOW" | "MEDIUM" | "HIGH";

interface FraudRiskBadgeProps {
  risk: FraudRisk;
}

const STYLES: Record<FraudRisk, string> = {
  LOW: "bg-[var(--accent-success)]/20 text-[var(--accent-success)] border-[var(--accent-success)]/40",
  MEDIUM: "bg-[var(--accent-warn)]/20 text-[var(--accent-warn)] border-[var(--accent-warn)]/40",
  HIGH: "bg-[var(--accent-danger)]/20 text-[var(--accent-danger)] border-[var(--accent-danger)]/40",
};

export default function FraudRiskBadge({ risk }: FraudRiskBadgeProps) {
  return (
    <span
      className={`inline-flex px-3 py-1 rounded-md border font-mono-clinical text-xs font-medium ${STYLES[risk]}`}
    >
      {risk} RISK
    </span>
  );
}
