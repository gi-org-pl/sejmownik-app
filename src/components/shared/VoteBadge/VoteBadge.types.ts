import type { Vote } from "@/types/votes";

export type VoteBadgeProps = {
  vote: Vote | null;
  showLabel?: boolean;
};
