# Daily Data Analysis

AI-powered copilot for daily business and product data. Helps small startup teams turn raw metrics into structured analysis and actionable recommendations instead of intuition-based decisions.

## Features

- **Daily Data Analysis** — Enter country, DAU, payment conversion rate, retention rate, and channel structure (paid/organic). Get a structured consulting-style report with:
  - Executive summary
  - Core bottleneck identification
  - Problem areas and impact
  - Prioritized, actionable recommendations
  - Optional market / regional context

## Tech Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for UI
- **OpenAI API** (e.g. GPT-4o-mini) for diagnosis generation

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure OpenAI**

   Copy the example env file and add your API key:

   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` and set:

   ```env
   OPENAI_API_KEY=sk-your-key-here
   ```

   Get a key from [OpenAI API keys](https://platform.openai.com/api-keys).

3. **Run locally**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Project Structure

- `app/` — Next.js App Router (layout, page, API route)
- `app/api/diagnose/` — POST endpoint for growth diagnosis
- `components/` — `GrowthDiagnosisForm`, `DiagnosisReport`
- `types/diagnosis.ts` — Input and report types

## API

- **POST `/api/diagnose`**

  Body (JSON):

  - `country` (string)
  - `dau` (number)
  - `paymentConversionRate` (number, e.g. 2.5 for 2.5%)
  - `retentionRate` (number, e.g. 40 for 40%)
  - `channelStructure`: `{ paid: number, organic: number }` (percentages, sum = 100)

  Returns a structured `GrowthDiagnosisReport` (executive summary, core bottleneck, problem areas, recommendations, optional market context).

## License

Private / use as needed.
