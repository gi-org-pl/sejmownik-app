import { VOTE_ICON_BY_VOTE } from "@/components/shared/VoteIcon/VoteIcon.constants";
import type { Vote } from "@/types/votes";

export const SEAT_GRID_VOTES_TEST_IDS = {
  seat: "seat-grid-votes-seat",
} as const;

export const SEAT_CLASS_NAME = "size-4 shrink-0 rounded";

export const getSeatToneClassName = (vote: Vote) =>
  VOTE_ICON_BY_VOTE[vote].circleClassName;
