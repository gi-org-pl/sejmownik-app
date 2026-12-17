import type { PositionBarRange } from "../PositionBar/PositionBar.types";

export type StatGraphic =
  | { type: "none" }
  | { type: "fill"; percent: number | null; tooltip?: string }
  | {
      type: "position";
      position: number | null;
      medianPosition: number;
      typicalRange?: PositionBarRange;
      tooltip?: string;
    }
  | { type: "steps"; level: number | null; tooltips?: string[] };

export type StatTone = "light" | "dark";

type StatDefaultBaseProps = {
  variant?: "default";
  label: string;
  value: string | null;
  loading?: boolean;
};

type StatLightProps = StatDefaultBaseProps & {
  tone?: "light";
  description?: string;
  graphic?: StatGraphic;
};

type StatDarkProps = StatDefaultBaseProps & {
  tone: "dark";
  description?: never;
  graphic?: never;
};

export type StatDefaultProps = StatLightProps | StatDarkProps;

export type StatTileProps = {
  variant: "tile";
  value: string | null;
  caption?: string;
  tone?: StatTone;
  loading?: boolean;
};

export type StatProps = StatDefaultProps | StatTileProps;
