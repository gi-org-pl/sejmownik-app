import type {
  SplitBarLegendVariant,
  SplitBarTone,
} from "@/components/shared/SplitBarLegend/SplitBarLegend.types";

export type { SplitBarTone };

export type SplitBarSegment = {
  id: string;
  label: string;
  value: number;
  tone: SplitBarTone;
};

export type SplitBarSize = "large" | "small";

export type SplitBarProps = {
  segments: SplitBarSegment[];
  size?: SplitBarSize;
  legend?: SplitBarLegendVariant | "none";
  "aria-label"?: string;
};
