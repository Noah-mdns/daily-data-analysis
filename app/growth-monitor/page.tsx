"use client";

import { useState } from "react";

type GrowthMonitorReport = {
  metric: string;
  change: string;
  rootCause: string;
  analysis: string;
  nextInvestigationSuggestions: string;
};

export default function GrowthMonitorPage() {
  const [reports, setReports] = useState<GrowthMonitorReport[] | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleRun = async () => {
    setIsLoading(true);
    setError(null);
    setReports(null);
    try {
      const res = await fetch("/api/growth-monitor");
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to run growth monitor.");
        return;
      }
      setReports(data.reports ?? []);
    } catch (e) {
      setError("Network error, please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <header className="mb-8">
          <h1 className="text-2xl font-bold">Daily Data Analysis</h1>
          <p className="mt-2 text-sm text-zinc-400">
            AI Growth Monitor — detect KPI anomalies for today and get
            automated root-cause analysis.
          </p>
        </header>

        <section className="mb-6 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-zinc-300">
                Today&apos;s KPI Check
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                The system compares today vs yesterday from{" "}
                <code className="rounded bg-zinc-800 px-1 py-0.5 text-[11px]">
                  data/metrics.csv
                </code>{" "}
                and calls the AI for any anomaly &gt; 5%.
              </p>
            </div>
            <button
              onClick={handleRun}
              disabled={isLoading}
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-black disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Running..." : "Run Analysis"}
            </button>
          </div>
        </section>

        {error && (
          <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {reports && reports.length === 0 && !error && (
          <p className="text-sm text-zinc-400">
            No anomalies detected for today (change &le; 5%).
          </p>
        )}

        {reports && reports.length > 0 && (
          <div className="space-y-6">
            {reports.map((report, idx) => (
              <article
                key={idx}
                className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4"
              >
                <header className="mb-3 flex items-baseline justify-between gap-4">
                  <div>
                    <h2 className="text-base font-semibold text-zinc-100">
                      Metric: {report.metric}
                    </h2>
                    <p className="mt-1 text-sm text-zinc-400">
                      Change:{" "}
                      <span className="font-medium text-accent">
                        {report.change}
                      </span>
                    </p>
                  </div>
                </header>

                <dl className="space-y-3 text-sm text-zinc-200">
                  <div>
                    <dt className="font-semibold text-zinc-300">
                      Root Cause
                    </dt>
                    <dd className="mt-1 whitespace-pre-line text-zinc-200">
                      {report.rootCause}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-zinc-300">
                      Analysis
                    </dt>
                    <dd className="mt-1 whitespace-pre-line text-zinc-200">
                      {report.analysis}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-zinc-300">
                      Next Investigation Suggestions
                    </dt>
                    <dd className="mt-1 whitespace-pre-line text-zinc-200">
                      {report.nextInvestigationSuggestions}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

