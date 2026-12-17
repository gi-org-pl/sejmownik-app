import { formatEventDate } from "./formatEventDate";

describe("formatEventDate()", () => {
  describe("given a date-only ISO string", () => {
    it("formats it as day, short month and year in Polish", () => {
      expect(formatEventDate("2026-10-08", "pl")).toBe("8 paź 2026");
    });

    it("follows the locale", () => {
      expect(formatEventDate("2026-10-08", "en")).toBe("Oct 8, 2026");
    });
  });

  describe("given an ISO timestamp", () => {
    it("formats the day in Warsaw time", () => {
      expect(formatEventDate("2026-10-08T23:30:00Z", "pl")).toBe("9 paź 2026");
    });
  });

  describe("given a string that is not an ISO date", () => {
    it("returns null", () => {
      expect(formatEventDate("8 paź 2026", "pl")).toBeNull();
      expect(formatEventDate("", "pl")).toBeNull();
    });
  });

  describe("given an impossible ISO date", () => {
    it("returns null", () => {
      expect(formatEventDate("2026-13-45", "pl")).toBeNull();
    });
  });
});
