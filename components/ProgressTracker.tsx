"use client";

type Step = "intake" | "analysis" | "report";

interface ProgressTrackerProps {
  currentStep: Step;
}

const STEPS: { id: Step; label: string }[] = [
  { id: "intake", label: "Intake" },
  { id: "analysis", label: "Analysis" },
  { id: "report", label: "Report" },
];

export default function ProgressTracker({ currentStep }: ProgressTrackerProps) {
  const currentIndex = STEPS.findIndex((s) => s.id === currentStep);

  return (
    <div className="space-y-4">
      <h4 className="font-mono-clinical text-xs uppercase tracking-wider text-[var(--text-muted)]">
        Progress
      </h4>
      <div className="space-y-3">
        {STEPS.map((step, index) => {
          const isActive = index <= currentIndex;
          const isCurrent = index === currentIndex;
          return (
            <div key={step.id} className="flex items-center gap-3">
              <div
                className={`w-2 h-2 rounded-full flex-shrink-0 transition-colors ${
                  isActive
                    ? isCurrent
                      ? "bg-[var(--accent-primary)]"
                      : "bg-[var(--accent-success)]"
                    : "bg-[var(--border)]"
                }`}
              />
              <span
                className={`font-mono-clinical text-sm ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
