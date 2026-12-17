import type { PositionBarRange } from "@/components/shared/PositionBar/PositionBar.types";

type BarPositionsInput = {
  position: number | null;
  medianPosition: number;
  typicalRange?: PositionBarRange;
};

type BarPositions = {
  position: number | null;
  medianPosition: number;
  typicalRange?: PositionBarRange;
};

export type MedianRelation = "above" | "below" | "at";

export const clampToScale = (value: number) =>
  Math.min(100, Math.max(0, value));

export const getBarPositions = ({
  position,
  medianPosition,
  typicalRange,
}: BarPositionsInput): BarPositions => ({
  position: position === null ? null : clampToScale(position),
  medianPosition: clampToScale(medianPosition),
  typicalRange: typicalRange
    ? {
        from: clampToScale(Math.min(typicalRange.from, typicalRange.to)),
        to: clampToScale(Math.max(typicalRange.from, typicalRange.to)),
      }
    : undefined,
});

export const getMedianRelation = (
  position: number,
  medianPosition: number,
): MedianRelation => {
  if (position > medianPosition) return "above";
  if (position < medianPosition) return "below";
  return "at";
};
