import { getSummary } from "./getSummary";

describe("getSummary()", () => {
  describe("given several months", () => {
    it("returns the period, the total and the earliest highest month", () => {
      expect(
        getSummary([
          { month: "2024-01", value: 1 },
          { month: "2024-02", value: 2 },
          { month: "2024-03", value: 2 },
        ]),
      ).toEqual({
        first: "2024-01",
        last: "2024-03",
        total: 5,
        peak: { month: "2024-02", value: 2 },
      });
    });
  });
});
