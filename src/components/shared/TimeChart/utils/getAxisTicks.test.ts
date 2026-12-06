import { getAxisTicks } from "./getAxisTicks";

describe("getAxisTicks()", () => {
  describe("given a maximum up to 5", () => {
    it.each([
      [1, [0, 1]],
      [3, [0, 1, 2, 3]],
      [5, [0, 1, 2, 3, 4, 5]],
    ])("uses every integer up to a maximum of %i", (max, ticks) => {
      expect(getAxisTicks(max)).toEqual(ticks);
    });
  });

  describe("given a maximum above 5", () => {
    it.each([
      [6, [0, 2, 4, 6]],
      [10, [0, 2, 4, 6, 8, 10]],
      [11, [0, 5, 10, 15]],
      [37, [0, 10, 20, 30, 40]],
      [1234, [0, 500, 1000, 1500]],
    ])("uses a round step for %i", (max, ticks) => {
      expect(getAxisTicks(max)).toEqual(ticks);
    });

    it("keeps at most 6 lines and whole numbers", () => {
      for (let max = 6; max <= 2000; max += 1) {
        const ticks = getAxisTicks(max);

        expect(ticks.length).toBeLessThanOrEqual(6);
        expect(ticks.every(Number.isInteger)).toBe(true);
        expect(ticks.at(-1)).toBeGreaterThanOrEqual(max);
        expect(ticks.at(-2)).toBeLessThan(max);
      }
    });
  });

  describe("given no positive maximum", () => {
    it.each([
      0,
      -3,
      Number.NaN,
      Number.POSITIVE_INFINITY,
    ])("returns 0 and 1 for %s", (max) => {
      expect(getAxisTicks(max)).toEqual([0, 1]);
    });
  });
});
