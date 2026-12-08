import { getSegmentShares } from "./getSegmentShares";

const counts = {
  forCount: 40,
  againstCount: 30,
  abstainCount: 10,
  absentCount: 20,
};

describe("getSegmentShares()", () => {
  it("counts people who did not vote in the total for the partial bar", () => {
    expect(getSegmentShares(counts, "partial")).toEqual({
      for: 0.4,
      against: 0.3,
      abstain: 0.1,
    });
  });

  it("leaves them out of the total for the full bar", () => {
    expect(getSegmentShares(counts, "full")).toEqual({
      for: 0.5,
      against: 0.375,
      abstain: 0.125,
    });
  });

  it("returns 0 for a zero count", () => {
    expect(getSegmentShares({ ...counts, againstCount: 0 }, "full")).toEqual({
      for: 0.8,
      against: 0,
      abstain: 0.2,
    });
  });

  it("returns an empty result when the total is 0", () => {
    const nobodyVoted = {
      forCount: 0,
      againstCount: 0,
      abstainCount: 0,
      absentCount: 19,
    };

    expect(getSegmentShares(nobodyVoted, "full")).toEqual({
      for: 0,
      against: 0,
      abstain: 0,
    });
    expect(
      getSegmentShares({ ...nobodyVoted, absentCount: 0 }, "partial"),
    ).toEqual({ for: 0, against: 0, abstain: 0 });
  });

  it("keeps a non-zero share above the visible minimum", () => {
    const shares = getSegmentShares(
      { forCount: 153, againstCount: 1, abstainCount: 0, absentCount: 2 },
      "partial",
    );

    expect(shares.against).toBe(0.02);
  });

  it("treats an invalid count as 0", () => {
    const shares = getSegmentShares(
      {
        forCount: 10,
        againstCount: -1,
        abstainCount: 1.5,
        absentCount: Number.NaN,
      },
      "partial",
    );

    expect(shares).toEqual({ for: 1, against: 0, abstain: 0 });
  });
});
