import type { TimeChartPoint } from "../TimeChart.types";
import { isValidMonth } from "./isValidMonth";

export type TimeChartRow = {
  month: string;
  value: number | null;
};

export type NormalizedPoints = {
  months: TimeChartPoint[];
  rows: TimeChartRow[];
  problems: string[];
  isIncomplete: boolean;
};

const isValidValue = (value: number): boolean =>
  Number.isInteger(value) && value >= 0;

const toMonthNumber = (month: string): number => {
  const [year, monthNumber] = month.split("-").map(Number);

  return year * 12 + monthNumber - 1;
};

const toMonth = (monthNumber: number): string => {
  const year = String(Math.floor(monthNumber / 12)).padStart(4, "0");
  const month = String((monthNumber % 12) + 1).padStart(2, "0");

  return `${year}-${month}`;
};

export const normalizePoints = (points: TimeChartPoint[]): NormalizedPoints => {
  const dated = points.filter(({ month }) => isValidMonth(month));
  const malformed = points.filter(({ month }) => !isValidMonth(month));
  const sorted = [...dated].sort(
    (first, second) => toMonthNumber(first.month) - toMonthNumber(second.month),
  );

  const months: TimeChartPoint[] = [];
  const rows: TimeChartRow[] = [];
  const gaps: string[] = [];
  const duplicates: string[] = [];
  const invalidValues: TimeChartPoint[] = [];

  for (const { month, value } of sorted) {
    const previous = months.at(-1);

    if (previous?.month === month) {
      duplicates.push(month);
      rows.push({ month, value });
      continue;
    }

    if (previous) {
      for (
        let monthNumber = toMonthNumber(previous.month) + 1;
        monthNumber < toMonthNumber(month);
        monthNumber += 1
      ) {
        const missing = toMonth(monthNumber);

        gaps.push(missing);
        months.push({ month: missing, value: 0 });
        rows.push({ month: missing, value: null });
      }
    }

    if (!isValidValue(value)) {
      invalidValues.push({ month, value });
    }

    months.push({ month, value: isValidValue(value) ? value : 0 });
    rows.push({ month, value });
  }

  const isUnsorted = dated.some((point, index) => point !== sorted[index]);
  const problems: string[] = [];

  if (isUnsorted) {
    problems.push("unsorted points sorted by month");
  }

  if (gaps.length > 0) {
    problems.push(`missing months drawn as 0 (${gaps.join(", ")})`);
  }

  if (duplicates.length > 0) {
    problems.push(
      `repeated months, only the first is drawn (${duplicates.join(", ")})`,
    );
  }

  if (malformed.length > 0) {
    problems.push(
      `malformed months not drawn (${malformed.map(({ month }) => month).join(", ")})`,
    );
  }

  if (invalidValues.length > 0) {
    problems.push(
      `invalid values drawn as 0 (${invalidValues.map(({ month, value }) => `${month}: ${String(value)}`).join(", ")})`,
    );
  }

  const isIncomplete = [gaps, duplicates, malformed, invalidValues].some(
    (found) => found.length > 0,
  );

  return { months, rows: [...rows, ...malformed], problems, isIncomplete };
};
