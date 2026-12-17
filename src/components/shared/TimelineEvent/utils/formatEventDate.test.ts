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

  describe("given an ISO timestamp with an offset", () => {
    it("formats the day in Warsaw time", () => {
      expect(formatEventDate("2026-10-08T23:30:00Z", "pl")).toBe("9 paź 2026");
      expect(formatEventDate("2026-10-08T23:30:00+02:00", "pl")).toBe(
        "8 paź 2026",
      );
    });
  });

  describe("given an ISO timestamp without an offset", () => {
    it("treats it as Warsaw time and keeps its day", () => {
      expect(formatEventDate("2026-10-08T23:30:00", "pl")).toBe("8 paź 2026");
      expect(formatEventDate("2026-10-08T00:15:00.000", "pl")).toBe(
        "8 paź 2026",
      );
    });
  });

  describe("given a string that is not an ISO date", () => {
    it("returns null", () => {
      expect(formatEventDate("8 paź 2026", "pl")).toBeNull();
      expect(formatEventDate("", "pl")).toBeNull();
    });
  });

  describe("given an impossible calendar date", () => {
    it("returns null instead of rolling over", () => {
      expect(formatEventDate("2026-13-45", "pl")).toBeNull();
      expect(formatEventDate("2026-02-31", "pl")).toBeNull();
      expect(formatEventDate("2026-02-30T10:00:00Z", "pl")).toBeNull();
    });
  });

  describe("given an impossible offset", () => {
    it("returns null instead of throwing", () => {
      expect(formatEventDate("2026-10-08T10:00:00+99:00", "pl")).toBeNull();
      expect(formatEventDate("2026-10-08T10:00:00+02:60", "pl")).toBeNull();
    });
  });

  describe("given an impossible time", () => {
    it("returns null", () => {
      expect(formatEventDate("2026-10-08T24:00:00", "pl")).toBeNull();
      expect(formatEventDate("2026-10-08T10:60", "pl")).toBeNull();
      expect(formatEventDate("2026-10-08T10:00:60Z", "pl")).toBeNull();
    });
  });
});
