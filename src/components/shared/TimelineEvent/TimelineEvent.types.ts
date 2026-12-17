import type { SplitBarTone } from "../SplitBarLegend/SplitBarLegend.types";
import type { TimelineState } from "../TimelineMarker/TimelineMarker.types";
import type { VoteSplitBarCounts } from "../VoteSplitBar/VoteSplitBar.types";

export type TimelineEventVotes = VoteSplitBarCounts;

export type TimelineEventVoteKind = "for" | "against" | "abstain" | "absent";

export type TimelineEventLegendEntry = {
  id: TimelineEventVoteKind;
  countKey: keyof TimelineEventVotes;
  tone: SplitBarTone;
};

export type TimelineEventProps = {
  date: string | null;
  isDeadline?: boolean;
  title: string;
  description?: string;
  state: TimelineState;
  votes?: TimelineEventVotes;
  hasNext?: boolean;
  as?: "li" | "div";
};
