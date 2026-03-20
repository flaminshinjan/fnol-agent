import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { buildAnalysisPrompt } from "@/lib/prompts";
import type { FNOLReport } from "@/lib/types";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages?.length) {
      return NextResponse.json(
        { error: "Missing messages" },
        { status: 400 }
      );
    }

    const prompt = buildAnalysisPrompt(messages);

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2048,
      messages: [{ role: "user", content: prompt }],
    });

    const textContent = response.content.find((c) => c.type === "text");
    const text = textContent && "text" in textContent ? textContent.text : "";

    // Parse JSON - handle potential markdown code blocks
    let jsonStr = text.trim();
    const codeBlockMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (codeBlockMatch) {
      jsonStr = codeBlockMatch[1].trim();
    }

    const report: FNOLReport = JSON.parse(jsonStr);

    // Validate required fields
    if (
      !report.fraud_signals ||
      !report.fraud_risk ||
      !report.severity ||
      !report.claim_type ||
      !report.summary ||
      !report.estimated_range ||
      !report.recommended_next_steps
    ) {
      throw new Error("Invalid report structure from model");
    }

    return NextResponse.json(report);
  } catch (err) {
    console.error("Analyze API error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Analysis failed" },
      { status: 500 }
    );
  }
}
