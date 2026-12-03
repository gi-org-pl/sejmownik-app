import { getSegmentShares, MIN_VISIBLE_SHARE } from "./getSegmentShares";

const sum = (numbers: number[]) =>
  numbers.reduce((total, number) => total + number, 0);

describe("getSegmentShares()", () => {
  describe("given positive values", () => {
    it("returns shares that follow the values", () => {
      expect(getSegmentShares([2, 1, 1])).toEqual([0.5, 0.25, 0.25]);
    });
  });

  describe("given a zero value", () => {
    it("returns 0 for it", () => {
      expect(getSegmentShares([3, 0, 1])).toEqual([0.75, 0, 0.25]);
    });
  });

  describe("given a total of 0", () => {
    it.each([
      [[]],
      [[0, 0]],
      [[-1, Number.NaN]],
    ])("returns an empty result for %j", (values) => {
      expect(getSegmentShares(values)).toEqual([]);
    });
  });

  describe("given an invalid value among valid ones", () => {
    it("treats it as 0", () => {
      expect(
        getSegmentShares([
          1,
          -5,
          Number.NaN,
          Number.POSITIVE_INFINITY,
          undefined as unknown as number,
          1,
        ]),
      ).toEqual([0.5, 0, 0, 0, 0, 0.5]);
    });
  });

  describe("given a very small non-zero value", () => {
    it("keeps its share at the visible minimum", () => {
      const shares = getSegmentShares([369, 4]);

      expect(shares[1]).toBe(MIN_VISIBLE_SHARE);
      expect(sum(shares)).toBeCloseTo(1);
    });
  });

  describe("given a value that drops below the minimum after scaling", () => {
    it("raises it too", () => {
      const shares = getSegmentShares([9797, 1, 202]);

      expect(shares[1]).toBe(MIN_VISIBLE_SHARE);
      expect(shares[2]).toBe(MIN_VISIBLE_SHARE);
      expect(sum(shares)).toBeCloseTo(1);
    });
  });

  describe("given more segments than the minimum allows", () => {
    it("lowers the minimum so the shares still fit", () => {
      const shares = getSegmentShares([1000, ...Array(60).fill(1)]);

      expect(Math.min(...shares)).toBeCloseTo(1 / 62);
      expect(sum(shares)).toBeCloseTo(1);
    });
  });
});
