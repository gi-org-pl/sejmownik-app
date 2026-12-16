import voteAbsentIcon from "@/assets/vectors/vote-absent.svg";
import voteAbstainIcon from "@/assets/vectors/vote-abstain.svg";
import voteCheckIcon from "@/assets/vectors/vote-check.svg";
import voteCrossIcon from "@/assets/vectors/vote-cross.svg";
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

export const VOTE_ICON_GLYPH_MASK_CLASS_NAME: Record<VoteIconSize, string> = {
  16: "mask-size-[8px_7px]",
  24: "mask-size-[12px_10px]",
  32: "mask-size-[16px_13px]",
};

export const NULL_VOTE_ICON: VoteIconConfig = {
  circleClassName: "border border-gi-gray bg-transparent",
  glyph: null,
};

export const VOTE_ICON_BY_VOTE: Record<Vote, VoteIconConfig> = {
  yes: {
    circleClassName: "bg-gi-green",
    glyph: {
      iconUrl: voteCheckIcon,
      className: "text-white",
      testId: "vote-icon-check",
    },
  },
  no: {
    circleClassName: "bg-gi-red",
    glyph: {
      iconUrl: voteCrossIcon,
      className: "text-white",
      testId: "vote-icon-cross",
    },
  },
  abstain: {
    circleClassName: "bg-gi-navy",
    glyph: {
      iconUrl: voteAbstainIcon,
      className: "text-white",
      testId: "vote-icon-wave",
    },
  },
  absent: {
    circleClassName: "border border-gi-dark-ash bg-white",
    glyph: {
      iconUrl: voteAbsentIcon,
      className: "text-gi-dark-gray",
      testId: "vote-icon-minus",
    },
  },
};

export const getVoteIconConfig = (vote: Vote | null): VoteIconConfig =>
  vote === null ? NULL_VOTE_ICON : VOTE_ICON_BY_VOTE[vote];
