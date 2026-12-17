import type { TimelineEventLegendEntry } from "./TimelineEvent.types";

export const TIMELINE_EVENT_TEST_IDS = {
  root: "timeline-event",
  date: "timeline-event-date",
  line: "timeline-event-line",
  votes: "timeline-event-votes",
  votesBar: "timeline-event-votes-bar",
} as const;

export const TIMELINE_EVENT_LEGEND: TimelineEventLegendEntry[] = [
  { id: "for", countKey: "forCount", tone: "positive" },
  { id: "against", countKey: "againstCount", tone: "negative" },
  { id: "abstain", countKey: "abstainCount", tone: "caution" },
  { id: "absent", countKey: "absentCount", tone: "neutral" },
];
