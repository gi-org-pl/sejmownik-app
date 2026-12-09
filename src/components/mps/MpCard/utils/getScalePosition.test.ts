import { getScalePosition } from "./getScalePosition";

describe("getScalePosition", () => {
  describe("given a value within the scale", () => {
    it("returns its share of the scale", () => {
      expect(getScalePosition(50, 200)).toBe(25);
    });
  });

  describe("given a value outside the scale", () => {
    it("clamps it to the ends", () => {
      expect(getScalePosition(300, 200)).toBe(100);
      expect(getScalePosition(-5, 200)).toBe(0);
    });
  });

  describe("given an empty scale", () => {
    it("returns 0", () => {
      expect(getScalePosition(10, 0)).toBe(0);
    });
  });
});
