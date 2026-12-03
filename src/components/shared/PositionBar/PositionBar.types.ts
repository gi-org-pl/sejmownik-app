export type PositionBarSize = "normal" | "big";

export type PositionBarRange = { from: number; to: number };

// Every number is a share of the scale, already clamped to 0-100.
export type PositionBarProps = {
  position: number | null;
  medianPosition: number;
  typicalRange?: PositionBarRange;
  size?: PositionBarSize;
};
