"use client";

import { useState } from "react";
import Link from "next/link";
import { GrowthDiagnosisForm } from "@/components/GrowthDiagnosisForm";
import { DiagnosisReport } from "@/components/DiagnosisReport";
import type { GrowthDiagnosisInput, GrowthDiagnosisReport } from "@/types/diagnosis";

export default function Home() {
  const [report, setReport] = useState<GrowthDiagnosisReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (input: GrowthDiagnosisInput) => {
    setError(null);
    setReport(null);
    setIsLoading(true);
    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Request failed");
        return;
      }
      setReport(data as GrowthDiagnosisReport);
    } catch (e) {
      setError("Network or unexpected error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-800 bg-zinc-900/50">
        <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
          <h1 className="text-2xl font-bold text-white">Daily Data Analysis</h1>
          <p className="mt-1 text-sm text-zinc-400">
            AI-powered daily metrics analysis for your products and markets
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <section className="mb-8 rounded-lg border border-zinc-700/50 bg-zinc-900/30 p-4">
          <h2 className="text-sm font-semibold text-zinc-400 mb-2">新手练习 Demo</h2>
          <p className="text-sm text-zinc-500 mb-3">先跑两个小 demo 熟悉代码和 Cursor，详见项目里的 DEMOS.md</p>
          <div className="flex gap-4">
            <Link href="/demo/counter" className="text-accent hover:underline text-sm">Demo 1：计数器</Link>
            <Link href="/demo/data" className="text-accent hover:underline text-sm">Demo 2：调用 API</Link>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-lg font-semibold text-zinc-200 mb-4">Daily Data Analysis</h2>
          <div className="rounded-xl border border-zinc-700 bg-zinc-900/50 p-6">
            <GrowthDiagnosisForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>
        </section>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-red-400">
            {error}
          </div>
        )}

        {report && (
          <section>
            <DiagnosisReport report={report} />
          </section>
        )}
      </main>
    </div>
  );
}
