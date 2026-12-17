import { clampToScale } from "@/utils/scale/getBarPositions";
import { StatTooltip } from "../StatTooltip/StatTooltip";
import type { StatFillProps } from "./StatFill.types";

export const STAT_FILL_TEST_IDS = {
  track: "stat-fill-track",
  fill: "stat-fill-fill",
} as const;

export const StatFill = ({ percent, tooltip }: StatFillProps) => (
  <StatTooltip
    text={percent === null ? undefined : tooltip}
    className="block w-full pt-1.25"
  >
    <div
      data-testid={STAT_FILL_TEST_IDS.track}
      className="relative h-3 w-full rounded-full bg-gi-dark-ash"
    >
      {percent === null ? null : (
        <div
          data-testid={STAT_FILL_TEST_IDS.fill}
          className="absolute inset-y-0 left-0 rounded-full bg-gi-primary"
          style={{ width: `${clampToScale(percent)}%` }}
        />
      )}
    </div>
  </StatTooltip>
);
