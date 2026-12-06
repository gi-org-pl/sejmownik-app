import type { TimeChartPoint } from "./TimeChart.types";

export const series = (start: string, values: number[]): TimeChartPoint[] => {
  const [year, month] = start.split("-").map(Number);

  return values.map((value, index) => ({
    month: new Date(Date.UTC(year, month - 1 + index, 1))
      .toISOString()
      .slice(0, 7),
    value,
  }));
};

export const TERM = series(
  "2023-11",
  [
    0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 3, 0, 1, 0,
    1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1,
  ],
);
