import { loadCsvData } from "./data_loader";
import {
  aggregateByDate,
  computeMetricChanges,
} from "./metric_calculator";
import { detectAnomalies, getAnomalousMetrics } from "./anomaly_detector";
import { analyzeDimensions } from "./dimension_analyzer";
import { generateAIReport } from "./ai_reporter";

export type GrowthMonitorReport = {
  metric: string;
  change: string;
  rootCause: string;
  analysis: string;
  nextInvestigationSuggestions: string;
};

export async function runGrowthMonitor(
  csvPath: string,
  threshold = 0.05
): Promise<GrowthMonitorReport[]> {
  const rows = await loadCsvData(csvPath);
  const daily = aggregateByDate(rows);
  const changes = computeMetricChanges(daily);
  const anomalies = detectAnomalies(changes, threshold);
  const anomalousMetrics = getAnomalousMetrics(anomalies);

  if (anomalousMetrics.length === 0) {
    return [];
  }

  const todayDate = daily[daily.length - 1].date;
  const yesterdayDate = daily[daily.length - 2].date;

  const reports: GrowthMonitorReport[] = [];

  for (const anomaly of anomalousMetrics) {
    const dimAnalysis = analyzeDimensions(
      rows,
      anomaly.metric,
      todayDate,
      yesterdayDate
    );

    const aiReport = await generateAIReport({
      metric: anomaly.metric,
      changeRate: anomaly.changeRate,
      dimensionAnalysis: dimAnalysis,
    });

    reports.push({
      metric: aiReport.metricLabel,
      change: aiReport.changeLabel,
      rootCause: aiReport.rootCause,
      analysis: aiReport.analysis,
      nextInvestigationSuggestions: aiReport.nextInvestigationSuggestions,
    });
  }

  return reports;
}

