import { NextResponse } from "next/server";
import { runGrowthMonitor } from "@/lib/growth_monitor_service";

export async function GET() {
  try {
    const csvPath =
      process.env.METRICS_CSV_PATH || "data/metrics.csv";

    const reports = await runGrowthMonitor(csvPath);

    return NextResponse.json(
      {
        reports,
        csvPath,
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error(err);
    const message =
      err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

