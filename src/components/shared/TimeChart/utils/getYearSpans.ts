export type YearSpan = {
  year: string;
  start: number;
  length: number;
};

export type YearSpans = {
  spans: YearSpan[];
  dividers: number[];
};

export const getYearSpans = (months: string[]): YearSpans => {
  const spans: YearSpan[] = [];
  const dividers: number[] = [];

  for (const [index, month] of months.entries()) {
    const [year, monthNumber] = month.split("-");
    const current = spans.at(-1);

    if (current?.year === year) {
      current.length += 1;
    } else {
      spans.push({ year, start: index, length: 1 });
    }

    if (monthNumber === "01" && index > 0) {
      dividers.push(index);
    }
  }

  return { spans, dividers };
};
