"use client";

type Severity = "MINOR" | "MODERATE" | "SEVERE";

interface SeverityBadgeProps {
  severity: Severity;
}

const STYLES: Record<Severity, string> = {
  MINOR: "bg-[var(--accent-success)]/20 text-[var(--accent-success)] border-[var(--accent-success)]/40",
  MODERATE: "bg-[var(--accent-warn)]/20 text-[var(--accent-warn)] border-[var(--accent-warn)]/40",
  SEVERE: "bg-[var(--accent-danger)]/20 text-[var(--accent-danger)] border-[var(--accent-danger)]/40",
};

export default function SeverityBadge({ severity }: SeverityBadgeProps) {
  return (
    <span
      className={`inline-flex px-3 py-1 rounded-md border font-mono-clinical text-xs font-medium ${STYLES[severity]}`}
    >
      {severity}
    </span>
  );
}
