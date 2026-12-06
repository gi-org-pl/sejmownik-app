import type { PositionBarRange } from "../PositionBar/PositionBar.types";

export type FactLayout = "stacked" | "inline" | "barOnly";

export type FactSize = "normal" | "big";

type FactBaseProps = {
  label: string;
  layout?: FactLayout;
  size?: FactSize;
};

export type FillFactProps = FactBaseProps & {
  kind: "fill";
  percent: number | null;
};

export type PositionFactProps = FactBaseProps & {
  kind: "position";
 feature/fact-63
  value: number | null;

  // A number is formatted by Fact; a string is shown as given.
  value: number | string | null;
 main
  position: number | null;
  medianPosition: number;
  typicalRange?: PositionBarRange;
};

export type FactProps = FillFactProps | PositionFactProps;
