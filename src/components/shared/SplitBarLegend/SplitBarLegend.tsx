import type { SplitBarLegendProps, SplitBarTone } from "./SplitBarLegend.types";

export const SPLIT_BAR_LEGEND_TEST_IDS = {
  marker: "split-bar-legend-marker",
  separator: "split-bar-legend-separator",
} as const;

const MARKER_TONE_CLASS_NAMES: Record<SplitBarTone, string> = {
  positive: "bg-gi-green",
  caution: "bg-gi-navy",
  negative: "bg-gi-red",
  neutral: "border border-gi-dark-ash bg-white",
  enacted: "bg-gi-primary",
  pending: "bg-gi-secondary",
  vetoed: "bg-gi-orange",
  inProgress: "border border-gi-dark-ash bg-gi-ash",
};

export const SplitBarLegend = ({
  items,
  variant = "markers",
  "aria-label": ariaLabel,
}: SplitBarLegendProps) => {
  if (items.length === 0) {
    return null;
  }

  const isSlash = variant === "slash";

  return (
    <ul
      aria-label={ariaLabel}
      className={`flex flex-wrap items-center gap-y-1 text-sm leading-5 ${isSlash ? "gap-x-1" : "gap-x-4"}`}
    >
      {items.map((item, index) => (
        <li
          key={`${item.id}-${index}`}
          className="flex items-center gap-1 whitespace-nowrap"
        >
          {isSlash ? null : (
            <span
              aria-hidden="true"
              data-testid={SPLIT_BAR_LEGEND_TEST_IDS.marker}
              className={`mr-1 size-3 shrink-0 rounded ${MARKER_TONE_CLASS_NAMES[item.tone]}`}
            />
          )}
          <strong className="font-bold text-gi-primary">{item.count}</strong>{" "}
          <span className="text-gi-dark-gray">{item.label}</span>
          {isSlash && index < items.length - 1 ? (
            <span
              aria-hidden="true"
              data-testid={SPLIT_BAR_LEGEND_TEST_IDS.separator}
              className="text-gi-dark-gray"
            >
              /
            </span>
          ) : null}
        </li>
      ))}
    </ul>
  );
};
