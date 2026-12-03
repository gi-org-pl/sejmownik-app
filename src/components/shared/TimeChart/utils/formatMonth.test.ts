import { formatMonth } from "./formatMonth";

describe("formatMonth()", () => {
  describe("given an ISO year and month", () => {
    it("returns the Polish month name and the year", () => {
      expect(formatMonth("2023-11")).toBe("listopad 2023");
    });
  });

  describe("given a malformed month", () => {
    it.each(["2023-13", "abc", ""])("returns %j as given", (month) => {
      expect(formatMonth(month)).toBe(month);
    });
  });
});
