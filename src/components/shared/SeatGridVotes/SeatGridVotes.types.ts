import type { Vote } from "@/types/votes";

export type SeatGridVotesCounts = Record<Vote, number>;

export type SeatGridVotesClub = {
  id: string;
  name: string;
  shortName: string;
  logoSrc?: string;
  votes: SeatGridVotesCounts;
};

export type SeatGridVotesHeadingLevel = 2 | 3 | 4;

export type SeatGridVotesProps = {
  title?: string;
  clubs: SeatGridVotesClub[];
  headingLevel?: SeatGridVotesHeadingLevel;
};
