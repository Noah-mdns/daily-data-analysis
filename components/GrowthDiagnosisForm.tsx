"use client";

import { useState } from "react";
import type { GrowthDiagnosisInput } from "@/types/diagnosis";

const MIDDLE_EAST_COUNTRIES = [
  "Saudi Arabia",
  "UAE",
  "Egypt",
  "Turkey",
  "Iran",
  "Iraq",
  "Kuwait",
  "Qatar",
  "Bahrain",
  "Oman",
  "Jordan",
  "Lebanon",
  "Other (specify)",
];

interface GrowthDiagnosisFormProps {
  onSubmit: (input: GrowthDiagnosisInput) => Promise<void>;
  isLoading: boolean;
}

export function GrowthDiagnosisForm({ onSubmit, isLoading }: GrowthDiagnosisFormProps) {
  const [country, setCountry] = useState("");
  const [countryOther, setCountryOther] = useState("");
  const [dau, setDau] = useState("");
  const [conversionRate, setConversionRate] = useState("");
  const [retentionRate, setRetentionRate] = useState("");
  const [paidPct, setPaidPct] = useState("");
  const [organicPct, setOrganicPct] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const paid = parseFloat(paidPct) || 0;
    const organic = parseFloat(organicPct) || 0;
    if (Math.abs(paid + organic - 100) > 0.01) {
      alert("Paid + Organic must sum to 100%.");
      return;
    }
    const resolvedCountry = country === "Other (specify)" ? countryOther : country;
    if (!resolvedCountry.trim()) {
      alert("Please select or enter a country.");
      return;
    }
    await onSubmit({
      country: resolvedCountry.trim(),
      dau: parseInt(dau, 10) || 0,
      paymentConversionRate: parseFloat(conversionRate) || 0,
      retentionRate: parseFloat(retentionRate) || 0,
      channelStructure: { paid, organic },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="country" className="block text-sm font-medium text-zinc-300 mb-1">
          Country / Market
        </label>
        <select
          id="country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="w-full rounded-lg border border-zinc-600 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          required
        >
          <option value="">Select market</option>
          {MIDDLE_EAST_COUNTRIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {country === "Other (specify)" && (
          <input
            type="text"
            value={countryOther}
            onChange={(e) => setCountryOther(e.target.value)}
            placeholder="Enter country"
            className="mt-2 w-full rounded-lg border border-zinc-600 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          />
        )}
      </div>

      <div>
        <label htmlFor="dau" className="block text-sm font-medium text-zinc-300 mb-1">
          DAU (Daily Active Users)
        </label>
        <input
          id="dau"
          type="number"
          min={0}
          value={dau}
          onChange={(e) => setDau(e.target.value)}
          placeholder="e.g. 10000"
          className="w-full rounded-lg border border-zinc-600 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          required
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="conversion" className="block text-sm font-medium text-zinc-300 mb-1">
            Payment Conversion Rate (%)
          </label>
          <input
            id="conversion"
            type="number"
            min={0}
            max={100}
            step={0.1}
            value={conversionRate}
            onChange={(e) => setConversionRate(e.target.value)}
            placeholder="e.g. 2.5"
            className="w-full rounded-lg border border-zinc-600 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            required
          />
        </div>
        <div>
          <label htmlFor="retention" className="block text-sm font-medium text-zinc-300 mb-1">
            Retention Rate (%)
          </label>
          <input
            id="retention"
            type="number"
            min={0}
            max={100}
            step={0.1}
            value={retentionRate}
            onChange={(e) => setRetentionRate(e.target.value)}
            placeholder="e.g. 40"
            className="w-full rounded-lg border border-zinc-600 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            required
          />
        </div>
      </div>

      <div>
        <span className="block text-sm font-medium text-zinc-300 mb-2">
          Channel Structure (must sum to 100%)
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="paid" className="text-zinc-400 text-sm">Paid</label>
            <input
              id="paid"
              type="number"
              min={0}
              max={100}
              value={paidPct}
              onChange={(e) => setPaidPct(e.target.value)}
              placeholder="e.g. 60"
              className="w-24 rounded-lg border border-zinc-600 bg-zinc-900 px-3 py-2 text-white placeholder-zinc-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
            <span className="text-zinc-500">%</span>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="organic" className="text-zinc-400 text-sm">Organic</label>
            <input
              id="organic"
              type="number"
              min={0}
              max={100}
              value={organicPct}
              onChange={(e) => setOrganicPct(e.target.value)}
              placeholder="e.g. 40"
              className="w-24 rounded-lg border border-zinc-600 bg-zinc-900 px-3 py-2 text-white placeholder-zinc-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
            <span className="text-zinc-500">%</span>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-lg bg-accent px-4 py-3 font-medium text-zinc-900 hover:bg-accent-light focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-zinc-900 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Analyzing…" : "Run Growth Diagnosis"}
      </button>
    </form>
  );
}
