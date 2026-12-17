export type TimelineState =
  | "done"
  | "current"
  | "pending"
  | "rejected"
  | "votedFor";

export type TimelineMarkerGlyph = {
  iconUrl: string;
  maskSizeClassName: string;
};

export type TimelineMarkerConfig = {
  className: string;
  glyph: TimelineMarkerGlyph | null;
  hasDot: boolean;
};

export type TimelineMarkerProps = {
  state: TimelineState;
};
