import type { TimeChartPoint } from "../TimeChart.types";

export type TimeChartSummary = {
  first: string;
  last: string;
  total: number;
  peak: TimeChartPoint;
};

export const getSummary = (months: TimeChartPoint[]): TimeChartSummary => ({
  first: months[0].month,
  last: months[months.length - 1].month,
  total: months.reduce((sum, { value }) => sum + value, 0),
  peak: months.reduce((highest, point) =>
    point.value > highest.value ? point : highest,
  ),
});
