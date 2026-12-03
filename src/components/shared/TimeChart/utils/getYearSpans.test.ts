import { getYearSpans } from "./getYearSpans";

const monthsFrom = (year: number, month: number, count: number) =>
  Array.from({ length: count }, (_, index) =>
    new Date(Date.UTC(year, month - 1 + index, 1)).toISOString().slice(0, 7),
  );

describe("getYearSpans()", () => {
  describe("given a series that starts and ends mid-year", () => {
    const { spans, dividers } = getYearSpans(monthsFrom(2023, 11, 35));

    it("centres a label on the months a year has", () => {
      expect(spans).toEqual([
        { year: "2023", start: 0, length: 2 },
        { year: "2024", start: 2, length: 12 },
        { year: "2025", start: 14, length: 12 },
        { year: "2026", start: 26, length: 9 },
      ]);
    });

    it("puts a divider at each January", () => {
      expect(dividers).toEqual([2, 14, 26]);
    });
  });

  describe("given a series that starts in January", () => {
    it("puts no divider at the first month shown", () => {
      expect(getYearSpans(monthsFrom(2024, 1, 13)).dividers).toEqual([12]);
    });
  });

  describe("given a single month", () => {
    it("returns one span and no divider", () => {
      expect(getYearSpans(["2024-01"])).toEqual({
        spans: [{ year: "2024", start: 0, length: 1 }],
        dividers: [],
      });
    });
  });

  describe("given no months", () => {
    it("returns nothing", () => {
      expect(getYearSpans([])).toEqual({ spans: [], dividers: [] });
    });
  });
});
