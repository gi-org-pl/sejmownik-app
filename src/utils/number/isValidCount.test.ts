import { isValidCount, toValidCount } from "./isValidCount";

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
