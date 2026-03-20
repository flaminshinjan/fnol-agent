"use client";

interface ClaimTypeCardProps {
  Icon: React.ElementType;
  label: string;
  description: string;
  onClick: () => void;
  delay?: number;
}

export default function ClaimTypeCard({
  Icon,
  label,
  description,
  onClick,
  delay = 0,
}: ClaimTypeCardProps) {
  return (
    <button
      onClick={onClick}
      className="card-glow w-full text-left p-6 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] hover:border-[var(--accent-primary)]/30 transition-all duration-300 group animate-fade-slide-up opacity-0"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "forwards" }}
    >
      <span className="mb-4 block group-hover:scale-110 transition-transform text-[var(--accent-primary)]">
        <Icon className="h-8 w-8" strokeWidth={1.5} />
      </span>
      <h3 className="font-mono-clinical text-lg font-medium text-[var(--text-primary)] mb-2">
        {label}
      </h3>
      <p className="text-sm text-[var(--text-muted)]">{description}</p>
    </button>
  );
}
