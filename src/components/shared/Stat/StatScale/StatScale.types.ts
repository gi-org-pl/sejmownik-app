import type { PositionBarRange } from "../../PositionBar/PositionBar.types";

export type StatScaleProps = {
  position: number | null;
  medianPosition: number;
  typicalRange?: PositionBarRange;
  tooltip?: string;
};
