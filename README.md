# FNOL Agent — AI-Powered First Notice of Loss

An insurance claim intake system where users report incidents via a conversational AI agent. The agent dynamically adapts its questions based on claim type, extracts structured data, runs fraud signal detection, classifies severity, and generates a final FNOL report.

## Tech Stack

- **Frontend:** Next.js 14 (App Router) + Tailwind CSS
- **AI:** Anthropic Claude API (claude-sonnet-4-20250514) with streaming
- **State:** Session-based (no database)

## Setup

1. **Install dependencies**

   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Configure API key**

   Copy the example env file and add your Anthropic API key:

   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` and set:

   ```
   ANTHROPIC_API_KEY=sk-ant-your-key-here
   ```

   Get an API key at [console.anthropic.com](https://console.anthropic.com).

3. **Run the dev server**

   ```bash
   npm run dev
   # or
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## App Flow

1. **Claim Type Selection** — Choose from Auto Accident, Property Damage, Health/Injury, or Other
2. **Chat Intake** — ARIA (Automated Risk Intake Agent) asks 6–8 adaptive questions one at a time
3. **Analysis** — Fraud signals, severity, and settlement range are computed in the background
4. **Report** — View the structured FNOL report with recommended next steps

## Deploy on Vercel

1. Push to GitHub
2. Import the project in Vercel
3. Add `ANTHROPIC_API_KEY` in Environment Variables
4. Deploy

## Project Structure

```
/app
  page.tsx          — Claim type selection
  /claim/page.tsx   — Chat interface
  /report/page.tsx  — FNOL report display
  /api/chat/route.ts    — Streaming chat endpoint
  /api/analyze/route.ts — Fraud + report generation
/components
  ClaimTypeCard.tsx
  ChatMessage.tsx
  TypingIndicator.tsx
  SeverityBadge.tsx
  FraudRiskBadge.tsx
  FNOLReport.tsx
  ProgressTracker.tsx
/lib
  prompts.ts — System prompts
  types.ts   — TypeScript interfaces
/context
  FNOLContext.tsx — Session state
```
