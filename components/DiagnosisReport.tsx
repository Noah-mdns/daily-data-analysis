"use client";

import type { GrowthDiagnosisReport } from "@/types/diagnosis";

const SEVERITY_STYLES = {
  critical: "bg-red-500/20 text-red-400 border-red-500/40",
  high: "bg-amber-500/20 text-amber-400 border-amber-500/40",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40",
  low: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
};

interface DiagnosisReportProps {
  report: GrowthDiagnosisReport;
}

export function DiagnosisReport({ report }: DiagnosisReportProps) {
  const severityStyle = SEVERITY_STYLES[report.coreBottleneck.severity];

  return (
    <article className="rounded-xl border border-zinc-700 bg-zinc-900/80 p-6 sm:p-8 shadow-xl">
      <header className="border-b border-zinc-700 pb-4 mb-6">
        <h2 className="text-xl font-semibold text-white">Growth Diagnosis Report</h2>
        <p className="text-sm text-zinc-400 mt-1">Structured analysis and recommendations</p>
      </header>

      <section className="report-section mb-6">
        <h3>Executive Summary</h3>
        <p className="text-zinc-300 leading-relaxed">{report.executiveSummary}</p>
      </section>

      <section className="report-section mb-6">
        <h3>Core Bottleneck</h3>
        <div
          className={`rounded-lg border px-4 py-3 ${severityStyle}`}
        >
          <p className="font-medium">{report.coreBottleneck.title}</p>
          <p className="text-sm mt-1 opacity-90">{report.coreBottleneck.description}</p>
        </div>
      </section>

      {report.problemAreas.length > 0 && (
        <section className="report-section mb-6">
          <h3>Problem Areas</h3>
          <ul className="space-y-3">
            {report.problemAreas.map((item, i) => (
              <li key={i} className="rounded-lg border border-zinc-700 bg-zinc-800/50 p-4">
                <p className="font-medium text-zinc-200">{item.area}</p>
                <p className="text-sm text-zinc-400 mt-1">{item.finding}</p>
                <p className="text-sm text-zinc-500 mt-1">Impact: {item.impact}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="report-section mb-6">
        <h3>Recommendations</h3>
        <ol className="space-y-4">
          {report.recommendations
            .slice()
            .sort((a, b) => a.priority - b.priority)
            .map((rec, i) => (
              <li key={i} className="rounded-lg border border-zinc-700 bg-zinc-800/50 p-4">
                <p className="font-medium text-zinc-200">
                  #{rec.priority} — {rec.title}
                </p>
                <p className="text-sm text-zinc-300 mt-2">{rec.action}</p>
                <p className="text-sm text-accent/90 mt-1">Expected impact: {rec.expectedImpact}</p>
              </li>
            ))}
        </ol>
      </section>

      {report.marketContext && (
        <section className="report-section mb-6">
          <h3>Market Context</h3>
          <p className="text-zinc-300 leading-relaxed">{report.marketContext}</p>
        </section>
      )}

      {report.disclaimer && (
        <p className="text-xs text-zinc-500 border-t border-zinc-700 pt-4 mt-6">
          {report.disclaimer}
        </p>
      )}
    </article>
  );
}
