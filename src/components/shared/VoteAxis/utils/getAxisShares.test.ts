import { getAxisShares, isValidCount, toValidCount } from "./getAxisShares";

describe("getAxisShares()", () => {
  describe("given typical counts", () => {
    it("returns shares that follow the counts", () => {
      const { forShare, againstShare } = getAxisShares(187, 174);

      expect(forShare).toBeCloseTo(187 / 361);
      expect(againstShare).toBeCloseTo(174 / 361);
      expect(forShare + againstShare).toBeCloseTo(1);
    });

    it("gives equal counts half of the bar each", () => {
      expect(getAxisShares(50, 50)).toEqual({
        forShare: 0.5,
        againstShare: 0.5,
      });
    });
  });

  describe("given a zero count", () => {
    it("returns 0 for the zero side and 1 for the other", () => {
      expect(getAxisShares(10, 0)).toEqual({ forShare: 1, againstShare: 0 });
      expect(getAxisShares(0, 10)).toEqual({ forShare: 0, againstShare: 1 });
    });
  });

  describe("given both counts 0", () => {
    it("returns an empty result", () => {
      expect(getAxisShares(0, 0)).toEqual({ forShare: 0, againstShare: 0 });
    });
  });

  describe("given a very small non-zero side", () => {
    it("keeps a non-zero share above the visible minimum", () => {
      expect(getAxisShares(3, 397).forShare).toBeCloseTo(0.04);
      expect(getAxisShares(397, 3).againstShare).toBeCloseTo(0.04);
    });

    it("keeps the shares summing to 1", () => {
      const { forShare, againstShare } = getAxisShares(3, 397);

      expect(forShare + againstShare).toBeCloseTo(1);
    });
  });

  describe("given invalid counts", () => {
    it("treats negative, NaN, fractional and missing values as 0", () => {
      expect(getAxisShares(-5, 10)).toEqual({ forShare: 0, againstShare: 1 });
      expect(getAxisShares(Number.NaN, 10)).toEqual({
        forShare: 0,
        againstShare: 1,
      });
      expect(getAxisShares(2.5, 10)).toEqual({ forShare: 0, againstShare: 1 });
      expect(getAxisShares(undefined as unknown as number, 10)).toEqual({
        forShare: 0,
        againstShare: 1,
      });
    });

    it("returns an empty result when both are invalid", () => {
      expect(getAxisShares(-1, Number.NaN)).toEqual({
        forShare: 0,
        againstShare: 0,
      });
    });
  });
});

describe("isValidCount()", () => {
  it("accepts only non-negative integers", () => {
    expect(isValidCount(0)).toBe(true);
    expect(isValidCount(12)).toBe(true);
    expect(isValidCount(-1)).toBe(false);
    expect(isValidCount(1.5)).toBe(false);
    expect(isValidCount(Number.NaN)).toBe(false);
    expect(isValidCount(Number.POSITIVE_INFINITY)).toBe(false);
    expect(isValidCount("3")).toBe(false);
    expect(isValidCount(undefined)).toBe(false);
  });
});

describe("toValidCount()", () => {
  it("keeps valid counts and turns invalid ones into 0", () => {
    expect(toValidCount(7)).toBe(7);
    expect(toValidCount(-7)).toBe(0);
  });
});
