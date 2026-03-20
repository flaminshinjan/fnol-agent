"use client";

import { useRouter } from "next/navigation";
import ClaimTypeCard from "@/components/ClaimTypeCard";
import { useFNOL } from "@/context/FNOLContext";
import type { ClaimType } from "@/lib/types";
import { Car, Home, Stethoscope, Zap } from "lucide-react";

const CLAIM_TYPES: {
  id: ClaimType;
  icon: React.ElementType;
  label: string;
  description: string;
}[] = [
  {
    id: "auto",
    icon: Car,
    label: "Auto Accident",
    description: "Collision, comprehensive, or liability claims",
  },
  {
    id: "property",
    icon: Home,
    label: "Property Damage",
    description: "Home, commercial, or natural disaster",
  },
  {
    id: "health",
    icon: Stethoscope,
    label: "Health / Injury",
    description: "Medical claims, workers comp, personal injury",
  },
  {
    id: "other",
    icon: Zap,
    label: "Other",
    description: "Other types of claims or losses",
  },
];

export default function StartPage() {
  const router = useRouter();
  const { setClaimType } = useFNOL();

  const handleSelect = (type: ClaimType) => {
    setClaimType(type);
    router.push("/claim");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-surface)]">
        <h1 className="font-mono-clinical text-lg">FNOL.AI v1.0</h1>
        <div className="flex items-center gap-2">
          <span className="status-dot w-2 h-2 rounded-full bg-[var(--accent-success)]" />
          <span className="text-xs text-[var(--text-muted)]">Online</span>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-2xl">
          <h2 className="font-mono-clinical text-2xl md:text-3xl text-[var(--text-primary)] mb-2 animate-fade-slide-up opacity-0" style={{ animationDelay: "0ms", animationFillMode: "forwards" }}>
            What happened?
          </h2>
          <p className="text-[var(--text-muted)] mb-8 animate-fade-slide-up opacity-0" style={{ animationDelay: "50ms", animationFillMode: "forwards" }}>
            Select the type of incident to begin your claim intake.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {CLAIM_TYPES.map((ct, i) => (
              <ClaimTypeCard
                key={ct.id}
                Icon={ct.icon}
                label={ct.label}
                description={ct.description}
                onClick={() => handleSelect(ct.id)}
                delay={100 + i * 80}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
