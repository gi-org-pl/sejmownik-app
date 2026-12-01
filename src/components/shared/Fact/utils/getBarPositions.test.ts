import {
  clampToScale,
  getBarPositions,
  getMedianRelation,
} from "./getBarPositions";

describe("clampToScale()", () => {
  it("clamps values below 0 and above 100", () => {
    expect(clampToScale(-20)).toBe(0);
    expect(clampToScale(140)).toBe(100);
    expect(clampToScale(42)).toBe(42);
  });
});

describe("getBarPositions()", () => {
  it("clamps values below 0 and above 100", () => {
    expect(
      getBarPositions({
        position: 120,
        medianPosition: -5,
        typicalRange: { from: -10, to: 130 },
      }),
    ).toEqual({
      position: 100,
      medianPosition: 0,
      typicalRange: { from: 0, to: 100 },
    });
  });

  it("swaps a range whose from is greater than to", () => {
    expect(
      getBarPositions({
        position: 40,
        medianPosition: 50,
        typicalRange: { from: 66, to: 33 },
      }).typicalRange,
    ).toEqual({ from: 33, to: 66 });
  });

  it("keeps the marker inside the scale at 0 and 100", () => {
    expect(
      getBarPositions({ position: 0, medianPosition: 50 }).position,
    ).toBe(0);
    expect(
      getBarPositions({ position: 100, medianPosition: 50 }).position,
    ).toBe(100);
  });

  it("keeps a missing position and a missing range missing", () => {
    expect(getBarPositions({ position: null, medianPosition: 50 })).toEqual({
      position: null,
      medianPosition: 50,
      typicalRange: undefined,
    });
  });
});

describe("getMedianRelation()", () => {
  it.each([
    [80, 50, "above"],
    [20, 50, "below"],
    [50, 50, "at"],
  ] as const)(
    "returns the relation of %i to the median %i",
    (position, median, expected) => {
      expect(getMedianRelation(position, median)).toBe(expected);
    },
  );
});
