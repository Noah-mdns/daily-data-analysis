/**
 * Inputs for Growth Diagnosis (Feature 1)
 */
export interface GrowthDiagnosisInput {
  country: string;
  dau: number;
  paymentConversionRate: number; // e.g. 2.5 for 2.5%
  retentionRate: number; // e.g. 40 for 40%
  channelStructure: {
    paid: number; // percentage, e.g. 60
    organic: number; // percentage, e.g. 40
  };
}

/**
 * Structured report output from AI diagnosis
 */
export interface GrowthDiagnosisReport {
  executiveSummary: string;
  coreBottleneck: {
    title: string;
    description: string;
    severity: "critical" | "high" | "medium" | "low";
  };
  problemAreas: Array<{
    area: string;
    finding: string;
    impact: string;
  }>;
  recommendations: Array<{
    priority: number;
    title: string;
    action: string;
    expectedImpact: string;
  }>;
  marketContext?: string; // Middle East / country-specific insight
  disclaimer?: string;
}
