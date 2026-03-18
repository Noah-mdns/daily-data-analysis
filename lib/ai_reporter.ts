import OpenAI from "openai";
import type {
  DimensionAnalysisResult,
  DimensionContributionItem,
} from "./dimension_analyzer";
import type { MetricName } from "./types";

// 对齐 diagnose 接口的配置：支持 OpenAI 和 Kimi（Moonshot）
const apiKey =
  process.env.OPENAI_API_KEY || process.env.KIMI_API_KEY || "";
const useKimi =
  !!process.env.KIMI_API_KEY || !!process.env.OPENAI_API_BASE_URL;
const baseURL =
  process.env.OPENAI_API_BASE_URL ||
  (useKimi ? "https://api.moonshot.ai/v1" : undefined);
const chatModel =
  process.env.OPENAI_MODEL ||
  (useKimi ? "moonshot-v1-8k" : "gpt-4o-mini");

const openai = new OpenAI({ apiKey, baseURL });

export type AIReportInput = {
  metric: MetricName;
  changeRate: number;
  dimensionAnalysis: DimensionAnalysisResult;
};

export type AIReportOutput = {
  metricLabel: string;
  changeLabel: string;
  rootCause: string;
  analysis: string;
  nextInvestigationSuggestions: string;
};

function formatPercent(value: number): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${(value * 100).toFixed(1)}%`;
}

function formatContributionList(
  items: DimensionContributionItem[]
): { name: string; value: string }[] {
  return items.map((i) => ({
    name: i.name,
    value: formatPercent(i.contribution),
  }));
}

export async function generateAIReport(
  input: AIReportInput
): Promise<AIReportOutput> {
  const { metric, changeRate, dimensionAnalysis } = input;

  const metricLabelMap: Record<MetricName, string> = {
    new_users: "New Users",
    dau: "DAU",
    revenue: "Revenue",
  };

  const payloadForModel = {
    metric: metricLabelMap[metric],
    change_rate: formatPercent(changeRate),
    top_dimension: dimensionAnalysis.topDimensionType ?? "none",
    contribution: formatContributionList(
      dimensionAnalysis.topContributions
    ),
  };

  const systemPrompt = `
You are a senior growth analyst. 
Given metric change info and contribution by dimensions, provide:
1) Root Cause
2) Detailed Analysis
3) Next Investigation Suggestions

Return plain text sections, no markdown.
`;

  const userPrompt = `
Here is the structured data:

${JSON.stringify(payloadForModel, null, 2)}

Write a short report with 3 sections:
- Root Cause
- Analysis
- Next Investigation Suggestions
`;

  const completion = await openai.chat.completions.create({
    model: chatModel,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.4,
  });

  const text = completion.choices[0]?.message?.content ?? "";

  const rootMatch = text.match(/Root Cause:?([\s\S]*?)(Analysis:|$)/i);
  const analysisMatch = text.match(
    /Analysis:?([\s\S]*?)(Next Investigation Suggestions:|$)/i
  );
  const nextMatch = text.match(
    /Next Investigation Suggestions:?([\s\S]*)/i
  );

  return {
    metricLabel: metricLabelMap[metric],
    changeLabel: formatPercent(changeRate),
    rootCause: (rootMatch?.[1] ?? text).trim(),
    analysis: (analysisMatch?.[1] ?? "").trim(),
    nextInvestigationSuggestions: (nextMatch?.[1] ?? "").trim(),
  };
}

