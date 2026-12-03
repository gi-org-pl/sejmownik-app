import { useLingui } from "@lingui/react/macro";
import { useEffect } from "react";
import { formatGroupedNumber } from "@/utils/number/formatGroupedNumber";
import type { SplitBarProps, SplitBarTone } from "./SplitBar.types";
import { getSegmentShares, isValidValue } from "./utils/getSegmentShares";

export const SPLIT_BAR_TEST_IDS = {
  bar: "split-bar-track",
  segment: "split-bar-segment",
  dot: "split-bar-dot",
} as const;

const DOT_TONE_CLASS_NAMES: Record<SplitBarTone, string> = {
  positive: "bg-gi-green",
  caution: "bg-gi-orange",
  negative: "bg-gi-red",
  neutral: "bg-gi-dark-ash",
};

const BAR_TONE_CLASS_NAMES: Record<SplitBarTone, string> = {
  ...DOT_TONE_CLASS_NAMES,
  neutral: "bg-transparent",
};

export const SplitBar = ({
  segments,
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
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div
        aria-hidden="true"
        data-testid={SPLIT_BAR_TEST_IDS.bar}
        className="flex h-6 w-full overflow-hidden rounded-full border border-gi-gray bg-white"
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
      <ul
        aria-label={ariaLabel}
        className="flex flex-wrap gap-x-6 gap-y-2 text-sm leading-4 text-gi-dark-gray"
      >
        {segments.map((segment, index) => (
          <li
            key={`${segment.id}-${index}`}
            className="flex items-center gap-2 whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              data-testid={SPLIT_BAR_TEST_IDS.dot}
              className={`size-3 shrink-0 rounded-full ${DOT_TONE_CLASS_NAMES[segment.tone]}`}
            />
            <span>
              {segment.label}
              <span className="sr-only">:</span>
            </span>{" "}
            <strong className="font-bold text-gi-primary">
              {segment.value === undefined || segment.value === null
                ? t`brak danych`
                : formatGroupedNumber(segment.value)}
            </strong>
          </li>
        ))}
      </ul>
    </div>
  );
};
