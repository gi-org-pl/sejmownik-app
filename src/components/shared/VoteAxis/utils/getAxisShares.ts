import type { AxisShares } from "../VoteAxis.types";

const MIN_VISIBLE_SHARE = 0.04;

export const isValidCount = (count: unknown): count is number =>
  typeof count === "number" && Number.isInteger(count) && count >= 0;

export const toValidCount = (count: unknown): number =>
  isValidCount(count) ? count : 0;

export const getAxisShares = (
  forCount: number,
  againstCount: number,
): AxisShares => {
  const forVotes = toValidCount(forCount);
  const againstVotes = toValidCount(againstCount);
  const total = forVotes + againstVotes;

  if (total === 0) {
    return { forShare: 0, againstShare: 0 };
  }

  if (forVotes === 0) {
    return { forShare: 0, againstShare: 1 };
  }

  if (againstVotes === 0) {
    return { forShare: 1, againstShare: 0 };
  }

  const forShare = Math.min(
    Math.max(forVotes / total, MIN_VISIBLE_SHARE),
    1 - MIN_VISIBLE_SHARE,
  );

  return { forShare, againstShare: 1 - forShare };
};
