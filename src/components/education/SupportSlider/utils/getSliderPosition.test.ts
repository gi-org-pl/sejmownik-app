import {
  clampToScale,
  getSliderPosition,
  snapToStep,
} from "./getSliderPosition";

describe("getSliderPosition()", () => {
  it("returns the share of the scale", () => {
    expect(getSliderPosition(31, 0, 100)).toBeCloseTo(0.31);
    expect(getSliderPosition(0, 0, 100)).toBe(0);
    expect(getSliderPosition(100, 0, 100)).toBe(1);
  });

  it("counts the share from min", () => {
    expect(getSliderPosition(15, 10, 20)).toBe(0.5);
  });

  it("clamps a value below min and above max", () => {
    expect(getSliderPosition(-20, 0, 100)).toBe(0);
    expect(getSliderPosition(140, 0, 100)).toBe(1);
  });

  it("returns 0 when the scale is empty", () => {
    expect(getSliderPosition(5, 10, 10)).toBe(0);
  });
});

describe("clampToScale()", () => {
  it("keeps the value inside the scale", () => {
    expect(clampToScale(-1, 0, 100)).toBe(0);
    expect(clampToScale(101, 0, 100)).toBe(100);
    expect(clampToScale(42, 0, 100)).toBe(42);
  });
});

describe("snapToStep()", () => {
  it("snaps to the nearest step", () => {
    expect(snapToStep(31.04, 0, 100, 0.1)).toBe(31);
    expect(snapToStep(4.94, 0, 100, 0.1)).toBe(4.9);
    expect(snapToStep(7, 0, 100, 5)).toBe(5);
  });

  it("does not leave floating point noise", () => {
    expect(snapToStep(0.1 + 0.2, 0, 100, 0.1)).toBe(0.3);
    expect(snapToStep(4.899_999_999_9, 0, 100, 0.1)).toBe(4.9);
  });

  it("keeps the result inside the scale", () => {
    expect(snapToStep(-3, 0, 100, 0.1)).toBe(0);
    expect(snapToStep(140, 0, 100, 0.1)).toBe(100);
  });

  it("counts steps from min", () => {
    expect(snapToStep(12, 10, 20, 5)).toBe(10);
    expect(snapToStep(13, 10, 20, 5)).toBe(15);
  });
});
