import { useLingui } from "@lingui/react";
import { VoteIcon } from "@/components/shared/VoteIcon/VoteIcon";
import { getVoteLabel } from "@/constants/votes";
import { VOTE_BADGE_TEST_ID } from "./VoteBadge.constants";
import type { VoteBadgeProps } from "./VoteBadge.types";

export const VoteBadge = ({ vote, showLabel = true }: VoteBadgeProps) => {
  const { _ } = useLingui();

  return (
    <span
      data-testid={VOTE_BADGE_TEST_ID}
      className="inline-flex items-center gap-2"
    >
      <VoteIcon vote={vote} />
      <span
        className={
          showLabel ? "text-base leading-5 text-gi-primary" : "sr-only"
        }
      >
        {_(getVoteLabel(vote))}
      </span>
    </span>
  );
};
