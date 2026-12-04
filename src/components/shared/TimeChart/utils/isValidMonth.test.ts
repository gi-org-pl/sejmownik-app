import { isValidMonth } from "./isValidMonth";

describe("isValidMonth()", () => {
  describe("given an ISO year and month", () => {
    it.each(["1989-06", "2023-11", "2099-12"])("accepts %s", (month) => {
      expect(isValidMonth(month)).toBe(true);
    });
  });

  describe("given a malformed month or an implausible year", () => {
    it.each([
      "2023-13",
      "2023-00",
      "2023-1",
      "0224-01",
      "abc",
      "",
    ])("rejects %j", (month) => {
      expect(isValidMonth(month)).toBe(false);
    });
  });
});
