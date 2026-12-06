import { Trans, useLingui } from "@lingui/react/macro";
import type { ReactNode } from "react";
import { PositionBar } from "../PositionBar/PositionBar";
import type { FactLayout, FactProps, FactSize } from "./Fact.types";
import {
  clampToScale,
  getBarPositions,
  getMedianRelation,
} from "./utils/getBarPositions";

const FILL_BAR_HEIGHT_CLASS_NAMES: Record<FactSize, string> = {
  normal: "h-1.5",
  big: "h-3",
};

type FactRowProps = {
  layout: FactLayout;
  label: string;
  value: ReactNode;
  note?: ReactNode;
  bar: ReactNode;
  stackedGap: string;
};

const FactRow = ({
  layout,
  label,
  value,
  note,
  bar,
  stackedGap,
}: FactRowProps) => {
  if (layout === "barOnly") {
    return (
      <div className="flex w-full flex-col">
        <span className="sr-only">{label}</span>{" "}
        <span className="sr-only">{value}</span>
        {note}
        {bar}
      </div>
    );
  }

  if (layout === "inline") {
    return (
      <div className="flex w-full items-center gap-2 text-xs">
        <span className="w-18 shrink-0 truncate text-gi-dark-gray">
          {label}
        </span>
        <div className="min-w-0 flex-1">{bar}</div>
        <span className="min-w-7.5 shrink-0 text-right font-bold whitespace-nowrap text-gi-primary">
          {value}
        </span>
        {note}
      </div>
    );
  }

  return (
    <div className={`flex w-full flex-col text-sm ${stackedGap}`}>
      <div className="flex min-h-5 items-center justify-between gap-2">
        <span className="min-w-0 wrap-break-word text-gi-dark-gray">
          {label}
        </span>
        <span className="font-bold whitespace-nowrap text-gi-primary">
          {value}
        </span>
        {note}
      </div>
      {bar}
    </div>
  );
};

export const Fact = (props: FactProps) => {
  const { label, layout = "stacked", size = "normal" } = props;
  const { i18n } = useLingui();

  if (props.kind === "fill") {
    const { percent } = props;

    return (
      <FactRow
        layout={layout}
        label={label}
        stackedGap="gap-3"
        value={
          percent !== null ? (
            `${i18n.number(Math.round(percent))}%`
          ) : (
            <Trans>brak danych</Trans>
          )
        }
        bar={
          <div
            aria-hidden="true"
            data-testid="fact-track"
            className={`relative w-full rounded-full bg-gi-dark-ash ${FILL_BAR_HEIGHT_CLASS_NAMES[size]}`}
          >
            {percent !== null ? (
              <div
                data-testid="fact-fill"
                className="absolute inset-y-0 left-0 rounded-full bg-gi-primary"
                style={{ width: `${clampToScale(percent)}%` }}
              />
            ) : null}
          </div>
        }
      />
    );
  }

  const { value, position, medianPosition, typicalRange } = props;
  const bars = getBarPositions({ position, medianPosition, typicalRange });
  const relationLabels = {
    above: <Trans>powyżej mediany</Trans>,
    below: <Trans>poniżej mediany</Trans>,
    at: <Trans>na poziomie mediany</Trans>,
  };
  const relation =
    bars.position !== null
      ? getMedianRelation(bars.position, bars.medianPosition)
      : null;

  return (
    <FactRow
      layout={layout}
      label={label}
      stackedGap=""
 feature/fact-63
      value={value !== null ? i18n.number(value) : <Trans>brak danych</Trans>}

      value={
        value === null ? (
          <Trans>brak danych</Trans>
        ) : typeof value === "number" ? (
          i18n.number(value)
        ) : (
          value
        )
      }
 main
      note={
        relation ? (
          <span className="sr-only">{relationLabels[relation]}</span>
        ) : null
      }
      bar={
        <PositionBar
          position={bars.position}
          medianPosition={bars.medianPosition}
          typicalRange={bars.typicalRange}
          size={size}
        />
      }
    />
  );
};
