import checkIcon from "@/assets/vectors/check.svg";
import crossIcon from "@/assets/vectors/cross.svg";
import type {
  TimelineMarkerConfig,
  TimelineMarkerGlyph,
  TimelineState,
} from "./TimelineMarker.types";

export const TIMELINE_MARKER_TEST_IDS = {
  root: "timeline-marker",
  glyph: "timeline-marker-glyph",
} as const;

export const TIMELINE_STATES: TimelineState[] = [
  "done",
  "current",
  "pending",
  "rejected",
  "votedFor",
];

const CHECK_GLYPH: TimelineMarkerGlyph = { iconUrl: checkIcon };

const CROSS_GLYPH: TimelineMarkerGlyph = { iconUrl: crossIcon };

export const TIMELINE_MARKER_CONFIG: Record<
  TimelineState,
  TimelineMarkerConfig
> = {
  done: { className: "bg-gi-primary", glyph: CHECK_GLYPH },
  current: {
    className:
      "border-2 border-gi-secondary bg-gi-secondary inset-ring-5 inset-ring-white",
    glyph: null,
  },
  pending: { className: "border border-gi-dark-ash bg-white", glyph: null },
  rejected: { className: "bg-gi-red", glyph: CROSS_GLYPH },
  votedFor: { className: "bg-gi-green", glyph: CHECK_GLYPH },
};
