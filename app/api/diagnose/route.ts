import { NextResponse } from "next/server";
import OpenAI from "openai";
import type { GrowthDiagnosisInput, GrowthDiagnosisReport } from "@/types/diagnosis";

// 支持 OpenAI 或 Kimi：可用 OPENAI_API_KEY 或 KIMI_API_KEY；用 Kimi 时自动默认 baseURL 和模型
const apiKey = process.env.OPENAI_API_KEY || process.env.KIMI_API_KEY || "";
const useKimi = !!process.env.KIMI_API_KEY || !!process.env.OPENAI_API_BASE_URL;
// 国际版 key（platform.moonshot.ai）用 .ai；国内版 key（platform.moonshot.cn）用 .cn，在 .env.local 设 OPENAI_API_BASE_URL 覆盖
const baseURL =
  process.env.OPENAI_API_BASE_URL ||
  (useKimi ? "https://api.moonshot.ai/v1" : undefined);
const chatModel =
  process.env.OPENAI_MODEL ||
  (useKimi ? "moonshot-v1-8k" : "gpt-4o-mini");

const openai = new OpenAI({ apiKey, baseURL });

const REPORT_SCHEMA = `
Respond with a single JSON object (no markdown, no code fence) matching this structure:
{
  "executiveSummary": "2-4 sentences summarizing the situation and main finding",
  "coreBottleneck": {
    "title": "Short title for the main bottleneck",
    "description": "Clear explanation of why this is the core bottleneck",
    "severity": "critical" | "high" | "medium" | "low"
  },
  "problemAreas": [
    { "area": "Area name", "finding": "What the data shows", "impact": "Business impact" }
  ],
  "recommendations": [
    {
      "priority": 1,
      "title": "Recommendation title",
      "action": "Concrete action to take",
      "expectedImpact": "What improvement to expect"
    }
  ],
  "marketContext": "Optional: 1-2 sentences on Middle East or country-specific context if relevant",
  "disclaimer": "Optional: Short disclaimer that this is analytical guidance, not financial or legal advice"
}
`;

export async function POST(request: Request) {
  if (!apiKey) {
    return NextResponse.json(
      { error: "请在 .env.local 中配置 OPENAI_API_KEY 或 KIMI_API_KEY。" },
      { status: 503 }
    );
  }

  let input: GrowthDiagnosisInput;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { country, dau, paymentConversionRate, retentionRate, channelStructure } = input;
  if (
    typeof country !== "string" ||
    typeof dau !== "number" ||
    typeof paymentConversionRate !== "number" ||
    typeof retentionRate !== "number" ||
    !channelStructure ||
    typeof channelStructure.paid !== "number" ||
    typeof channelStructure.organic !== "number"
  ) {
    return NextResponse.json(
      { error: "Missing or invalid fields: country, dau, paymentConversionRate, retentionRate, channelStructure { paid, organic }" },
      { status: 400 }
    );
  }

  const prompt = `You are an expert growth consultant for overseas utility products and Middle East markets. Perform a structured growth diagnosis based on the following inputs. Output must be professional, actionable, and suitable for a consulting report.

Inputs:
- Country/Market: ${country}
- DAU: ${dau.toLocaleString()}
- Payment Conversion Rate: ${paymentConversionRate}%
- Retention Rate: ${retentionRate}%
- Channel structure: Paid ${channelStructure.paid}%, Organic ${channelStructure.organic}%

Tasks:
1. Identify the single core bottleneck (acquisition, activation, retention, revenue, or referral).
2. List 2-4 problem areas with clear findings and impact.
3. Give 3-5 prioritized, actionable recommendations with expected impact.
4. If the market is in the Middle East or a specific region, add brief market context (user behavior, payment habits, competition, or localization considerations).

${REPORT_SCHEMA}`;

  try {
    const completion = await openai.chat.completions.create({
      model: chatModel,
      messages: [
        {
          role: "system",
          content:
            "You output only valid JSON matching the requested schema. No markdown, no code block, no extra text.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.5,
    });

    const raw = completion.choices[0]?.message?.content?.trim();
    if (!raw) {
      return NextResponse.json(
        { error: "Empty response from AI" },
        { status: 502 }
      );
    }

    // Strip possible markdown code fence
    const jsonStr = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
    const parsed = JSON.parse(jsonStr) as GrowthDiagnosisReport;

    // Basic shape validation
    if (
      !parsed.executiveSummary ||
      !parsed.coreBottleneck?.title ||
      !parsed.coreBottleneck?.description ||
      !Array.isArray(parsed.recommendations)
    ) {
      return NextResponse.json(
        { error: "AI response did not match expected report structure" },
        { status: 502 }
      );
    }

    if (!parsed.problemAreas) parsed.problemAreas = [];
    if (!["critical", "high", "medium", "low"].includes(parsed.coreBottleneck.severity)) {
      parsed.coreBottleneck.severity = "medium";
    }

    return NextResponse.json(parsed);
  } catch (err: unknown) {
    if (err instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Failed to parse AI response as JSON" },
        { status: 502 }
      );
    }
    console.error("Diagnose API error:", err);
    const message =
      err && typeof err === "object" && "message" in err
        ? String((err as { message: unknown }).message)
        : "";
    const hint = message
      ? `接口返回：${message}`
      : "请检查 .env.local 中的 KIMI_API_KEY、网络或模型名（如 moonshot-v1-8k）。";
    return NextResponse.json(
      { error: `请求 AI 失败。${hint}` },
      { status: 500 }
    );
  }
}
