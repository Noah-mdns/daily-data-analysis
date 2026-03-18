import type { MetricRow, MetricName } from "./types";

export type DimensionType = "country" | "platform" | "version";

export type DimensionContributionItem = {
  dimensionType: DimensionType;
  name: string;
  contribution: number;
  absoluteChange: number;
};

export type DimensionAnalysisResult = {
  metric: MetricName;
  totalChange: number;
  topDimensionType: DimensionType | null;
  topContributions: DimensionContributionItem[];
};

function groupByDateAndDimension(
  rows: MetricRow[],
  date: string,
  metric: MetricName,
  dimension: DimensionType
): Map<string, number> {
  const map = new Map<string, number>();

  for (const row of rows) {
    if (row.date !== date) continue;
    const key = (row as any)[dimension] as string;
    const current = map.get(key) ?? 0;
    map.set(key, current + (row as any)[metric]);
  }

  return map;
}

function analyzeForDimension(
  rows: MetricRow[],
  metric: MetricName,
  todayDate: string,
  yesterdayDate: string,
  dimension: DimensionType,
  totalChange: number,
  minContributionAbs = 0.3
): DimensionContributionItem[] {
  const todayMap = groupByDateAndDimension(
    rows,
    todayDate,
    metric,
    dimension
  );
  const yesterdayMap = groupByDateAndDimension(
    rows,
    yesterdayDate,
    metric,
    dimension
  );

  const allKeys = new Set<string>([
    ...Array.from(todayMap.keys()),
    ...Array.from(yesterdayMap.keys()),
  ]);

  const items: DimensionContributionItem[] = [];

  for (const key of allKeys) {
    const todayValue = todayMap.get(key) ?? 0;
    const yesterdayValue = yesterdayMap.get(key) ?? 0;
    const diff = todayValue - yesterdayValue;
    if (diff === 0 || totalChange === 0) continue;

    const contribution = diff / totalChange;
    if (Math.abs(contribution) < minContributionAbs) continue;

    items.push({
      dimensionType: dimension,
      name: key,
      contribution,
      absoluteChange: diff,
    });
  }

  items.sort(
    (a, b) => Math.abs(b.contribution) - Math.abs(a.contribution)
  );

  return items;
}

export function analyzeDimensions(
  rows: MetricRow[],
  metric: MetricName,
  todayDate: string,
  yesterdayDate: string
): DimensionAnalysisResult {
  const todayTotal = rows
    .filter((r) => r.date === todayDate)
    .reduce((sum, r) => sum + (r as any)[metric], 0);
  const yesterdayTotal = rows
    .filter((r) => r.date === yesterdayDate)
    .reduce((sum, r) => sum + (r as any)[metric], 0);

  const totalChange = todayTotal - yesterdayTotal;

  const dimensionTypes: DimensionType[] = [
    "country",
    "platform",
    "version",
  ];

  const allContribs: DimensionContributionItem[] = [];
  for (const dim of dimensionTypes) {
    allContribs.push(
      ...analyzeForDimension(
        rows,
        metric,
        todayDate,
        yesterdayDate,
        dim,
        totalChange
      )
    );
  }

  if (allContribs.length === 0) {
    return {
      metric,
      totalChange,
      topDimensionType: null,
      topContributions: [],
    };
  }

  const topItem = allContribs[0];
  const topDimensionType = topItem.dimensionType;

  const topContributions = allContribs.filter(
    (item) => item.dimensionType === topDimensionType
  );

  return {
    metric,
    totalChange,
    topDimensionType,
    topContributions,
  };
}

