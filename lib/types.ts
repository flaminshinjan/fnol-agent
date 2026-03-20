export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export type ClaimType = "auto" | "property" | "health" | "other";

export interface FNOLReport {
  fraud_signals: string[];
  fraud_risk: "LOW" | "MEDIUM" | "HIGH";
  severity: "MINOR" | "MODERATE" | "SEVERE";
  claim_type: "AUTO" | "PROPERTY" | "HEALTH";
  summary: string;
  estimated_range: { min: number; max: number };
  recommended_next_steps: string[];
}
