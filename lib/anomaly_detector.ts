import type { MetricChange } from "./metric_calculator";

export type Anomaly = MetricChange & {
  isAnomaly: boolean;
};

export function detectAnomalies(
  changes: MetricChange[],
  threshold = 0.1
): Anomaly[] {
  return changes.map((c) => {
    const isAnomaly = Math.abs(c.changeRate) > threshold;
    return { ...c, isAnomaly };
  });
}

export function getAnomalousMetrics(anomalies: Anomaly[]): Anomaly[] {
  return anomalies.filter((a) => a.isAnomaly);
}

