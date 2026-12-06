export type TimeChartPoint = {
  month: string;
  value: number;
};

export type TimeChartProps = {
  points: TimeChartPoint[];
  "aria-label"?: string;
};
