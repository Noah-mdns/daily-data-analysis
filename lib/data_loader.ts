import fs from "node:fs";
import path from "node:path";

import type { MetricRow } from "./types";

export async function loadCsvData(csvPath: string): Promise<MetricRow[]> {
  const absPath = path.resolve(csvPath);
  const content = await fs.promises.readFile(absPath, "utf8");

  const lines = content
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const [headerLine, ...dataLines] = lines;
  const headers = headerLine.split(",").map((h) => h.trim());

  const requiredHeaders = [
    "date",
    "country",
    "platform",
    "version",
    "new_users",
    "dau",
    "revenue",
  ];

  for (const h of requiredHeaders) {
    if (!headers.includes(h)) {
      throw new Error(`Missing required CSV column: ${h}`);
    }
  }

  const rows: MetricRow[] = dataLines.map((line) => {
    const cols = line.split(",").map((c) => c.trim());
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      obj[h] = cols[idx] ?? "";
    });

    return {
      date: obj.date,
      country: obj.country,
      platform: obj.platform,
      version: obj.version,
      new_users: Number(obj.new_users),
      dau: Number(obj.dau),
      revenue: Number(obj.revenue),
    };
  });

  return rows;
}

