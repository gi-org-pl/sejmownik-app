import { normalizePoints } from "./normalizePoints";

describe("normalizePoints()", () => {
  describe("given consecutive ascending points", () => {
    it("keeps them and reports no problem", () => {
      const points = [
        { month: "2023-12", value: 1 },
        { month: "2024-01", value: 0 },
      ];

      expect(normalizePoints(points)).toEqual({
        months: points,
        rows: points,
        problems: [],
        isIncomplete: false,
      });
    });
  });

  describe("given unsorted points", () => {
    it("sorts them by month without changing the input", () => {
      const points = [
        { month: "2024-01", value: 2 },
        { month: "2023-12", value: 1 },
      ];
      const { months, problems } = normalizePoints(points);

      expect(months.map(({ month }) => month)).toEqual(["2023-12", "2024-01"]);
      expect(points[0].month).toBe("2024-01");
      expect(problems).toEqual(["unsorted points sorted by month"]);
    });
  });

  describe("given a gap across a year boundary", () => {
    it("draws the missing months as 0 and leaves their rows empty", () => {
      const { months, rows, problems } = normalizePoints([
        { month: "2023-11", value: 1 },
        { month: "2024-02", value: 2 },
      ]);

      expect(months.map(({ value }) => value)).toEqual([1, 0, 0, 2]);
      expect(rows.slice(1, 3)).toEqual([
        { month: "2023-12", value: null },
        { month: "2024-01", value: null },
      ]);
      expect(problems).toEqual([
        "missing months drawn as 0 (2023-12, 2024-01)",
      ]);
    });
  });

  describe("given invalid values", () => {
    it("draws them as 0 and lists them as given", () => {
      const { months, rows, problems } = normalizePoints([
        { month: "2024-01", value: -3 },
        { month: "2024-02", value: Number.NaN },
        { month: "2024-03", value: 1.5 },
      ]);

      expect(months.map(({ value }) => value)).toEqual([0, 0, 0]);
      expect(rows.map(({ value }) => value)).toEqual([-3, Number.NaN, 1.5]);
      expect(problems).toEqual([
        "invalid values drawn as 0 (2024-01: -3, 2024-02: NaN, 2024-03: 1.5)",
      ]);
    });
  });

  describe("given a repeated month", () => {
    it("draws the first and lists both", () => {
      const { months, rows, problems } = normalizePoints([
        { month: "2024-01", value: 2 },
        { month: "2024-01", value: 5 },
      ]);

      expect(months).toEqual([{ month: "2024-01", value: 2 }]);
      expect(rows).toHaveLength(2);
      expect(problems).toEqual([
        "repeated months, only the first is drawn (2024-01)",
      ]);
    });
  });

  describe("given a malformed month", () => {
    it("does not draw it and lists it last", () => {
      const { months, rows, problems } = normalizePoints([
        { month: "2024-13", value: 4 },
        { month: "2024-01", value: 1 },
      ]);

      expect(months).toEqual([{ month: "2024-01", value: 1 }]);
      expect(rows.at(-1)).toEqual({ month: "2024-13", value: 4 });
      expect(problems).toEqual(["malformed months not drawn (2024-13)"]);
    });
  });

  describe("given an invalid value on a month that is not drawn", () => {
    it("does not report it as drawn as 0", () => {
      const { problems, isIncomplete } = normalizePoints([
        { month: "2024-01", value: 2 },
        { month: "2024-01", value: -1 },
        { month: "2024-13", value: -1 },
      ]);

      expect(problems).toEqual([
        "repeated months, only the first is drawn (2024-01)",
        "malformed months not drawn (2024-13)",
      ]);
      expect(isIncomplete).toBe(false);
    });
  });

  describe("given a year typo", () => {
    it("does not fill the months in between", () => {
      const { months } = normalizePoints([
        { month: "0224-01", value: 1 },
        { month: "2024-01", value: 1 },
      ]);

      expect(months).toEqual([{ month: "2024-01", value: 1 }]);
    });
  });
});
