import voteAbstainIcon from "@/assets/vectors/vote-abstain.svg";
import voteCheckIcon from "@/assets/vectors/vote-check.svg";
import voteCrossIcon from "@/assets/vectors/vote-cross.svg";
import type {
  VoteSplitBarResult,
  VoteSplitBarSegment,
} from "./VoteSplitBar.types";

export const VOTE_SPLIT_BAR_TEST_IDS = {
  track: "vote-split-bar-track",
  segments: "vote-split-bar-segments",
  for: "vote-split-bar-for",
  against: "vote-split-bar-against",
  abstain: "vote-split-bar-abstain",
  absent: "vote-split-bar-absent",
  marker: "vote-split-bar-marker",
} as const;

export const SEGMENTS: { key: VoteSplitBarSegment; className: string }[] = [
  { key: "for", className: "bg-emerald-700" },
  { key: "against", className: "bg-red-700" },
  { key: "abstain", className: "bg-gi-dark-ash" },
];

export const MARKERS: Record<
  Exclude<VoteSplitBarResult, "none">,
  { icon: string; maskSize: string; className: string }
> = {
  for: {
    icon: voteCheckIcon,
    maskSize: "16px 16px",
    className: "bg-gi-green text-white",
  },
  against: {
    icon: voteCrossIcon,
    maskSize: "16px 16px",
    className: "bg-gi-red text-white",
  },
  abstain: {
    icon: voteAbstainIcon,
    maskSize: "12px 6px",
    className: "bg-gi-ash text-gi-dark-gray",
  },
};
