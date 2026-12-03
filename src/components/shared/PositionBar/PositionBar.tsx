import type { PositionBarProps, PositionBarSize } from "./PositionBar.types";

type SizeClassNames = {
  wrapper: string;
  scale: string;
  bar: string;
  inset: string;
  tick: string;
  marker: string;
  markerBorder: string;
};

const SIZE_CLASS_NAMES: Record<PositionBarSize, SizeClassNames> = {
  normal: {
    wrapper: "py-[5px]",
    scale: "h-5",
    bar: "top-[7px] h-1.5",
    inset: "inset-x-2",
    tick: "h-5",
    marker: "top-0.5 size-4",
    markerBorder: "border-2",
  },
  big: {
    wrapper: "",
    scale: "h-7",
    bar: "top-2 h-3",
    inset: "inset-x-2.75",
    tick: "h-7",
    marker: "top-[3px] size-5.5",
    markerBorder: "border-3",
  },
};

export const PositionBar = ({
  position,
  medianPosition,
  typicalRange,
  size = "normal",
}: PositionBarProps) => {
  const classNames = SIZE_CLASS_NAMES[size];

  return (
    <div aria-hidden="true" className={`w-full min-w-0 ${classNames.wrapper}`}>
      <div className={`relative ${classNames.scale}`}>
        <div
          className={`absolute inset-x-0 rounded-full bg-gi-dark-ash ${classNames.bar}`}
        />
        <div className={`absolute inset-y-0 ${classNames.inset}`}>
          {typicalRange ? (
            <div
              data-testid="position-bar-band"
              className={`absolute rounded-full bg-gi-light-primary/35 ${classNames.bar}`}
              style={{
                left: `${typicalRange.from}%`,
                width: `${typicalRange.to - typicalRange.from}%`,
              }}
            />
          ) : null}
          <div
            data-testid="position-bar-median"
            className={`absolute top-0 w-[2px] -translate-x-1/2 bg-gi-primary ${classNames.tick}`}
            style={{ left: `${medianPosition}%` }}
          />
          {position !== null ? (
            <div
              data-testid="position-bar-marker"
              className={`absolute -translate-x-1/2 rounded-full border-white bg-gi-primary ${classNames.markerBorder} ${classNames.marker}`}
              style={{ left: `${position}%` }}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};
