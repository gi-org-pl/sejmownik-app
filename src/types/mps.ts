import type { MpCardData } from "@/components/mps/MpCard/MpCard.types";

export type Constituency = {
  number: number;
  name: string;
  includesAbroadVotes: boolean;
  mps: MpCardData[];
};

export type MpsFixture = {
  constituencies: Constituency[];
};
