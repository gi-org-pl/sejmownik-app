export type VoteHeroResult = "passed" | "rejected";

export type VoteHeroProps = {
  result: VoteHeroResult;
  title: string;
  sittingNumber: number;
  votingNumber: number;
  date: string;
};
