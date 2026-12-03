import type { PositionBarRange } from "../PositionBar/PositionBar.types";

// Every number is a share of the scale, 0-100. Out-of-range values are
// clamped for drawing only.
export type StatPosition = {
  position: number | null;
  medianPosition: number;
  typicalRange?: PositionBarRange;
};

export type StatBar =
  | { type: "none" }
  | { type: "fill"; percent: number | null }
  | ({ type: "position" } & StatPosition)
  | { type: "steps"; level: number | null };

export type StatDefaultProps = {
  variant?: "default";
  label: string;
  // Already formatted by the parent (currency, grouping, percent).
  value: string | null;
  // Caption under the graphic.
  description?: string;
  bar?: StatBar;
};

export type StatTileProps = {
  variant: "tile";
  value: string | null;
  caption: string;
};

export type StatProps = StatDefaultProps | StatTileProps;
