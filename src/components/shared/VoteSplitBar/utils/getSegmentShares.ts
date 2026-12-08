import { getSegmentShares as getValueShares } from "../../SplitBar/utils/getSegmentShares";
import { toValidCount } from "../../VoteAxis/utils/getAxisShares";
import type {
  VoteSplitBarCounts,
  VoteSplitBarFill,
  VoteSplitBarShares,
} from "../VoteSplitBar.types";

export const getSegmentShares = (
  { forCount, againstCount, abstainCount, absentCount }: VoteSplitBarCounts,
  fill: VoteSplitBarFill,
): VoteSplitBarShares => {
  const voted = [forCount, againstCount, abstainCount].map(toValidCount);
  const counted =
    fill === "partial" ? [...voted, toValidCount(absentCount)] : voted;
  const [forShare = 0, againstShare = 0, abstainShare = 0] =
    getValueShares(counted);

  return { for: forShare, against: againstShare, abstain: abstainShare };
};
