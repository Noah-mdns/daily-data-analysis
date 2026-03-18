export type MetricRow = {
  date: string;
  country: string;
  platform: string;
  version: string;
  new_users: number;
  dau: number;
  revenue: number;
};

export type MetricName = "new_users" | "dau" | "revenue";

