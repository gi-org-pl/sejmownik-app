export type SplitBarTone = "positive" | "caution" | "negative" | "neutral";

export type SplitBarSegment = {
  id: string;
  label: string;
  value: number;
  tone: SplitBarTone;
};

export type SplitBarProps = {
  segments: SplitBarSegment[];
  "aria-label"?: string;
};
