import { useLingui } from "@lingui/react/macro";
import { useEffect } from "react";
import { SplitBarLegend } from "@/components/shared/SplitBarLegend/SplitBarLegend";
import { formatGroupedNumber } from "@/utils/number/formatGroupedNumber";
import type {
  SplitBarProps,
  SplitBarSize,
  SplitBarTone,
} from "./SplitBar.types";
import { getSegmentShares, isValidValue } from "./utils/getSegmentShares";

export const SPLIT_BAR_TEST_IDS = {
  bar: "split-bar-track",
  segment: "split-bar-segment",
} as const;

const BAR_TONE_CLASS_NAMES: Record<SplitBarTone, string> = {
  positive: "bg-gi-green",
  caution: "bg-gi-navy",
  negative: "bg-gi-red",
  neutral: "bg-transparent",
  enacted: "bg-gi-primary",
  pending: "bg-gi-secondary",
  vetoed: "bg-gi-orange",
  inProgress: "bg-gi-ash",
};

const BAR_SIZE_CLASS_NAMES: Record<SplitBarSize, string> = {
  large: "h-6",
  small: "h-4",
};

export const SplitBar = ({
  segments,
  size = "large",
  legend = "markers",
  "aria-label": ariaLabel,
}: SplitBarProps) => {
  const { t } = useLingui();

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }

    const invalid = segments.filter(({ value }) => !isValidValue(value));
    const ids = segments.map(({ id }) => id);
    const repeated = ids.filter((id, index) => ids.indexOf(id) !== index);

    if (invalid.length > 0) {
      console.warn(
        `SplitBar: invalid value treated as 0 in the bar (${invalid.map(({ id, value }) => `${id}: ${String(value)}`).join(", ")})`,
      );
    }

    if (repeated.length > 0) {
      console.warn(`SplitBar: repeated segment id (${repeated.join(", ")})`);
    }
  }, [segments]);

  if (segments.length === 0) {
    return null;
  }

  const shares = getSegmentShares(segments.map(({ value }) => value));

  return (
    <div className="flex w-full min-w-0 flex-col gap-2">
      <div
        aria-hidden="true"
        data-testid={SPLIT_BAR_TEST_IDS.bar}
        className={`flex w-full overflow-hidden rounded-full border border-gi-gray bg-white ${BAR_SIZE_CLASS_NAMES[size]}`}
      >
        {segments.map((segment, index) =>
          shares[index] ? (
            <div
              key={`${segment.id}-${index}`}
              data-testid={SPLIT_BAR_TEST_IDS.segment}
              className={`h-full ${BAR_TONE_CLASS_NAMES[segment.tone]}`}
              style={{ width: `${shares[index] * 100}%` }}
            />
          ) : null,
        )}
      </div>
      {legend === "none" ? null : (
        <SplitBarLegend
          aria-label={ariaLabel}
          variant={legend}
          items={segments.map(({ id, label, value, tone }) => ({
            id,
            label,
            tone,
            count:
              value === undefined || value === null
                ? t`brak danych`
                : formatGroupedNumber(value),
          }))}
        />
      )}
    </div>
  );
};
