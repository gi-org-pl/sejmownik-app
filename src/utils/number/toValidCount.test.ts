import { isValidCount, toValidCount } from "./toValidCount";

describe("isValidCount()", () => {
  describe("given a non-negative integer", () => {
    it("returns true", () => {
      expect(isValidCount(0)).toBe(true);
      expect(isValidCount(12)).toBe(true);
    });
  });

  describe("given any other value", () => {
    it("returns false", () => {
      expect(isValidCount(-1)).toBe(false);
      expect(isValidCount(1.5)).toBe(false);
      expect(isValidCount(Number.NaN)).toBe(false);
      expect(isValidCount(Number.POSITIVE_INFINITY)).toBe(false);
      expect(isValidCount("3")).toBe(false);
      expect(isValidCount(undefined)).toBe(false);
    });
  });
});

describe("toValidCount()", () => {
  describe("given a valid count", () => {
    it("returns it unchanged", () => {
      expect(toValidCount(0)).toBe(0);
      expect(toValidCount(7)).toBe(7);
    });
  });

  describe("given an invalid count", () => {
    it("returns 0", () => {
      expect(toValidCount(-7)).toBe(0);
      expect(toValidCount(Number.NaN)).toBe(0);
      expect(toValidCount(1.5)).toBe(0);
      expect(toValidCount("3")).toBe(0);
      expect(toValidCount(undefined)).toBe(0);
    });
  });
});
