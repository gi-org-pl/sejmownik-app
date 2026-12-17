import timelineCheckIcon from "@/assets/icons/timeline-check.svg";
import timelineCrossIcon from "@/assets/icons/timeline-cross.svg";
import type {
  TimelineMarkerConfig,
  TimelineMarkerGlyph,
  TimelineState,
} from "./TimelineMarker.types";

export const TIMELINE_MARKER_TEST_IDS = {
  root: "timeline-marker",
  glyph: "timeline-marker-glyph",
  dot: "timeline-marker-dot",
} as const;

export const TIMELINE_STATES: TimelineState[] = [
  "done",
  "current",
  "pending",
  "rejected",
  "votedFor",
];

const CHECK_GLYPH: TimelineMarkerGlyph = {
  iconUrl: timelineCheckIcon,
  maskSizeClassName: "mask-size-[12px_9px]",
};

const CROSS_GLYPH: TimelineMarkerGlyph = {
  iconUrl: timelineCrossIcon,
  maskSizeClassName: "mask-size-[9px_9px]",
};

export const TIMELINE_MARKER_CONFIG: Record<
  TimelineState,
  TimelineMarkerConfig
> = {
  done: { className: "bg-gi-primary", glyph: CHECK_GLYPH, hasDot: false },
  current: {
    className: "border-2 border-gi-secondary bg-white",
    glyph: null,
    hasDot: true,
  },
  pending: {
    className: "border border-gi-dark-ash bg-white",
    glyph: null,
    hasDot: false,
  },
  rejected: { className: "bg-gi-red", glyph: CROSS_GLYPH, hasDot: false },
  votedFor: { className: "bg-gi-green", glyph: CHECK_GLYPH, hasDot: false },
};
