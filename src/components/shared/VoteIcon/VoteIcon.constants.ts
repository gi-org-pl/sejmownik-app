import type { Vote } from "@/types/votes";
import type { VoteIconConfig, VoteIconSize } from "./VoteIcon.types";

export const VOTE_ICON_TEST_ID = "vote-icon";

export const VOTE_ICON_CIRCLE_TEST_ID = "vote-icon-circle";

export const DEFAULT_VOTE_ICON_SIZE: VoteIconSize = 24;

export const VOTE_ICON_SIZES: VoteIconSize[] = [16, 24, 32];

export const VOTE_ICON_SIZE_CLASS_NAME: Record<VoteIconSize, string> = {
  16: "size-4",
  24: "size-6",
  32: "size-8",
};

export const NULL_VOTE_ICON: VoteIconConfig = {
  circleClassName: "fill-transparent stroke-gi-gray",
  glyph: null,
};

export const VOTE_ICON_BY_VOTE: Record<Vote, VoteIconConfig> = {
  yes: {
    circleClassName: "fill-gi-green stroke-gi-green",
    glyph: {
      path: "M7 12.25L10.5 15.75L17 8.25",
      className: "stroke-white",
      testId: "vote-icon-check",
    },
  },
  no: {
    circleClassName: "fill-gi-red stroke-gi-red",
    glyph: {
      path: "M8 8L16 16M16 8L8 16",
      className: "stroke-white",
      testId: "vote-icon-cross",
    },
  },
  abstain: {
    circleClassName: "fill-gi-navy stroke-gi-navy",
    glyph: {
      path: "M7 12C8.667 10 10.333 10 12 12C13.667 14 15.333 14 17 12",
      className: "stroke-white",
      testId: "vote-icon-wave",
    },
  },
  absent: {
    circleClassName: "fill-white stroke-gi-dark-ash",
    glyph: {
      path: "M7.5 12H16.5",
      className: "stroke-gi-dark-gray",
      testId: "vote-icon-minus",
    },
  },
};

export const getVoteIconConfig = (vote: Vote | null): VoteIconConfig =>
  vote === null ? NULL_VOTE_ICON : VOTE_ICON_BY_VOTE[vote];
