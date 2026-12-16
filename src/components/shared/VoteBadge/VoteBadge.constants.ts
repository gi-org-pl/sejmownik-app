import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import type { Vote } from "@/types/votes";

export const VOTE_BADGE_TEST_ID = "vote-badge";

export const NULL_VOTE_BADGE_LABEL: MessageDescriptor = msg({
  id: "vote-badge.null",
  message: "brak danych",
});

export const VOTE_BADGE_LABEL_BY_VOTE: Record<Vote, MessageDescriptor> = {
  yes: msg({ id: "vote-badge.yes", message: "Za" }),
  no: msg({ id: "vote-badge.no", message: "Przeciw" }),
  abstain: msg({ id: "vote-badge.abstain", message: "Wstrzymał się" }),
  absent: msg({ id: "vote-badge.absent", message: "Nie głosował" }),
};

export const getVoteBadgeLabel = (vote: Vote | null): MessageDescriptor =>
  vote === null ? NULL_VOTE_BADGE_LABEL : VOTE_BADGE_LABEL_BY_VOTE[vote];
