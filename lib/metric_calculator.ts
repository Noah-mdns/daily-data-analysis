import type { MetricRow, MetricName } from "./types";

export type DailyAggregatedMetrics = {
  date: string;
  new_users: number;
  dau: number;
  revenue: number;
};

export type MetricChange = {
  metric: MetricName;
  today: number;
  yesterday: number;
  absoluteChange: number;
  changeRate: number;
};

export function aggregateByDate(rows: MetricRow[]): DailyAggregatedMetrics[] {
  const map = new Map<string, DailyAggregatedMetrics>();

  for (const row of rows) {
    const existing = map.get(row.date) ?? {
      date: row.date,
      new_users: 0,
      dau: 0,
      revenue: 0,
    };
    existing.new_users += row.new_users;
    existing.dau += row.dau;
    existing.revenue += row.revenue;
    map.set(row.date, existing);
  }

  return Array.from(map.values()).sort((a, b) =>
    a.date.localeCompare(b.date)
  );
}

export function computeMetricChanges(
  daily: DailyAggregatedMetrics[]
): MetricChange[] {
  if (daily.length < 2) {
    throw new Error("Need at least 2 days of data to compute changes.");
  }

  const today = daily[daily.length - 1];
  const yesterday = daily[daily.length - 2];
  const metrics: MetricName[] = ["new_users", "dau", "revenue"];

  return metrics.map((metric) => {
    const t = today[metric];
    const y = yesterday[metric];
    const absChange = t - y;
    const changeRate = y === 0 ? 0 : absChange / y;

    return {
      metric,
      today: t,
      yesterday: y,
      absoluteChange: absChange,
      changeRate,
    };
  });
}

