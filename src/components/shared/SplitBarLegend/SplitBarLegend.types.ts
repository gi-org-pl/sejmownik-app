export type SplitBarTone =
  | "positive"
  | "caution"
  | "negative"
  | "neutral"
  | "enacted"
  | "pending"
  | "vetoed"
  | "inProgress";

export type SplitBarLegendItem = {
  id: string;
  count: string;
  label: string;
  tone: SplitBarTone;
};

export type SplitBarLegendVariant = "slash" | "markers";

export type SplitBarLegendProps = {
  items: SplitBarLegendItem[];
  variant?: SplitBarLegendVariant;
  "aria-label"?: string;
};
