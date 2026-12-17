import type { Vote } from "@/types/votes";

export type SeatGridVotesCounts = Record<Vote, number>;

export type SeatGridVotesClub = {
  id: string;
  name: string;
  shortName: string;
  logoSrc?: string;
  votes: SeatGridVotesCounts;
};

export type SeatGridVotesProps = {
  title?: string;
  clubs: SeatGridVotesClub[];
};
