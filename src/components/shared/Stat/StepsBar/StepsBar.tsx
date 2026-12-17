import { Trans } from "@lingui/react/macro";
import { StatTooltip } from "../StatTooltip/StatTooltip";
import type { StepsBarProps } from "./StepsBar.types";

export const STEPS_BAR_TEST_IDS = {
  step: "steps-bar-step",
} as const;

const STEP_HEIGHT_CLASS_NAMES = [
  "h-3",
  "h-6",
  "h-9",
  "h-12",
  "h-14",
  "h-16",
] as const;

const TOTAL_STEPS = STEP_HEIGHT_CLASS_NAMES.length;

const getActiveSteps = (level: number | null) => {
  if (level === null) return 0;

  return Math.min(TOTAL_STEPS, Math.max(0, Math.round(level)));
};

export const StepsBar = ({ level, tooltips = [] }: StepsBarProps) => {
  const current = getActiveSteps(level);
  const total = TOTAL_STEPS;

  return (
    <>
      <div className="flex h-16 w-full items-end gap-1">
        {STEP_HEIGHT_CLASS_NAMES.map((heightClassName, index) => (
          <StatTooltip
            key={heightClassName}
            text={level === null ? undefined : tooltips[index]}
            className={`block min-w-px flex-1 ${heightClassName}`}
          >
            <div
              data-testid={STEPS_BAR_TEST_IDS.step}
              className={`size-full rounded ${
                index < current ? "bg-gi-primary" : "bg-gi-dark-ash"
              }`}
            />
          </StatTooltip>
        ))}
      </div>
      {level === null ? null : (
        <span className="sr-only">
          <Trans>
            poziom {current} z {total}
          </Trans>
        </span>
      )}
    </>
  );
};
