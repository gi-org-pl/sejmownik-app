import { Trans } from "@lingui/react/macro";
import type { StepsBarProps } from "./StepsBar.types";

const STEP_HEIGHT_CLASS_NAMES = [
  "h-2",
  "h-5.5",
  "h-9",
  "h-12.5",
  "h-16",
  "h-19.5",
] as const;

const TOTAL_STEPS = STEP_HEIGHT_CLASS_NAMES.length;

const getActiveSteps = (level: number | null) => {
  if (level === null) return 0;

  return Math.min(TOTAL_STEPS, Math.max(0, Math.round(level)));
};

export const StepsBar = ({ level }: StepsBarProps) => {
  const current = getActiveSteps(level);
  const total = TOTAL_STEPS;

  return (
    <>
      <div aria-hidden="true" className="flex h-19.5 w-full items-end gap-1">
        {STEP_HEIGHT_CLASS_NAMES.map((heightClassName, index) => (
          <div
            key={heightClassName}
            data-testid="steps-bar-step"
            className={`min-w-px flex-1 rounded-sm ${heightClassName} ${
              index < current ? "bg-gi-primary" : "bg-gi-dark-ash"
            }`}
          />
        ))}
      </div>
      {level !== null ? (
        <span className="sr-only">
          <Trans>
            poziom {current} z {total}
          </Trans>
        </span>
      ) : null}
    </>
  );
};
