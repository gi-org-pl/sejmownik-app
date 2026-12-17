export const REPORT_ROW_TEST_IDS = {
  bar: "report-row-bar",
  barFill: "report-row-bar-fill",
  change: "report-row-change",
} as const;

export const REPORT_ROW_BAR_FILL_CLASS_NAME = {
  latest: "bg-gi-primary",
  earlier: "bg-gi-secondary/60",
} as const;

export const REPORT_ROW_CHANGE_CLASS_NAME = {
  increase: "text-gi-green-hover",
  decrease: "text-gi-red-hover",
  first: "text-gi-dark-gray",
} as const;
