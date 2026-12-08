export type VoteSplitBarResult = "for" | "against" | "abstain" | "none";

export type VoteSplitBarFill = "partial" | "full";

export type VoteSplitBarProps = {
  forCount: number;
  againstCount: number;
  abstainCount: number;
  absentCount: number;
  result: VoteSplitBarResult;
  fill?: VoteSplitBarFill;
  "aria-label"?: string;
};

export type VoteSplitBarCounts = Pick<
  VoteSplitBarProps,
  "forCount" | "againstCount" | "abstainCount" | "absentCount"
>;

export type VoteSplitBarShares = {
  for: number;
  against: number;
  abstain: number;
};
