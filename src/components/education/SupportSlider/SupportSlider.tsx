import { Trans, useLingui } from "@lingui/react/macro";
import { type ChangeEvent, type KeyboardEvent, useId } from "react";
import type {
  SupportSliderProps,
  SupportSliderTone,
} from "./SupportSlider.types";
import { formatSupport, formatSupportNumber } from "./utils/formatSupport";
import {
  clampToScale,
  getSliderPosition,
  snapToStep,
} from "./utils/getSliderPosition";

const DEFAULT_MIN = 0;
const DEFAULT_MAX = 100;
const DEFAULT_STEP = 0.1;
// Page Up and Page Down move by a tenth of the scale.
const PAGE_STEPS_IN_SCALE = 10;
const HANDLE_SIZE_PX = 20;

type ToneClassNames = { fill: string; handle: string };

const TONE_CLASS_NAMES: Record<SupportSliderTone, ToneClassNames> = {
  teal: { fill: "bg-gi-primary", handle: "border-gi-primary" },
  azure: { fill: "bg-gi-blue", handle: "border-gi-blue" },
  sky: { fill: "bg-sky-500", handle: "border-sky-500" },
  grey: { fill: "bg-gi-gray", handle: "border-gi-gray" },
  orange: { fill: "bg-gi-orange", handle: "border-gi-orange" },
  red: { fill: "bg-gi-red", handle: "border-gi-red" },
};

type Scale = { min: number; max: number; step: number };

const resolveScale = ({
  min = DEFAULT_MIN,
  max = DEFAULT_MAX,
  step = DEFAULT_STEP,
}: Partial<Scale>): Scale => {
  const isScaleValid =
    Number.isFinite(min) && Number.isFinite(max) && max > min;
  const isStepValid = Number.isFinite(step) && step > 0;

  if (import.meta.env.DEV) {
    if (!isScaleValid) {
      console.warn("SupportSlider: max must be greater than min");
    }
    if (!isStepValid) {
      console.warn("SupportSlider: step must be greater than 0");
    }
  }

  return {
    min: isScaleValid ? min : DEFAULT_MIN,
    max: isScaleValid ? max : DEFAULT_MAX,
    step: isStepValid ? step : DEFAULT_STEP,
  };
};

const getValueForKey = (key: string, current: number, scale: Scale) => {
  const { min, max, step } = scale;
  const pageStep = Math.max(step, (max - min) / PAGE_STEPS_IN_SCALE);

  switch (key) {
    case "ArrowRight":
    case "ArrowUp":
      return current + step;
    case "ArrowLeft":
    case "ArrowDown":
      return current - step;
    case "PageUp":
      return current + pageStep;
    case "PageDown":
      return current - pageStep;
    case "Home":
      return min;
    case "End":
      return max;
    default:
      return null;
  }
};

export const SupportSlider = ({
  label,
  value,
  onChange,
  logo,
  tone = "teal",
  min,
  max,
  step,
}: SupportSliderProps) => {
  const { t } = useLingui();
  const labelId = useId();

  if (!label || label.trim() === "") {
    if (import.meta.env.DEV) {
      console.warn("SupportSlider: label is empty");
    }
    return null;
  }

  const scale = resolveScale({ min, max, step });
  const hasValue = value !== null && Number.isFinite(value);
  const current = hasValue
    ? clampToScale(value, scale.min, scale.max)
    : scale.min;
  const position = hasValue
    ? getSliderPosition(value, scale.min, scale.max)
    : 0;
  const toneClassNames = TONE_CLASS_NAMES[tone];
  const spoken = hasValue ? formatSupportNumber(value) : "";
  const valueText = hasValue ? t`${spoken} procent` : t`brak danych`;

  // The handle travels from its half width to the track width minus its half
  // width, the same way the native thumb does, so both always agree.
  const handleLeft = `calc((100% - ${HANDLE_SIZE_PX}px) * ${position})`;
  const fillWidth = `calc((100% - ${HANDLE_SIZE_PX}px) * ${position} + ${HANDLE_SIZE_PX / 2}px)`;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(
      snapToStep(Number(event.target.value), scale.min, scale.max, scale.step),
    );
  };

  // The keys are handled here so that each key calls onChange the same way in
  // every browser, then the default is stopped to avoid a second change.
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const next = getValueForKey(event.key, current, scale);

    if (next === null) return;

    event.preventDefault();

    const snapped = snapToStep(next, scale.min, scale.max, scale.step);

    if (snapped !== current) onChange(snapped);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-2.5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          {logo ? (
            <span aria-hidden="true" className="flex shrink-0">
              {logo}
            </span>
          ) : null}
          <span
            id={labelId}
            className="min-w-0 text-base leading-[normal] font-bold wrap-break-word text-gi-primary"
          >
            {label}
          </span>
        </div>
        <span className="shrink-0 text-base leading-[normal] font-bold whitespace-nowrap text-gi-primary">
          {hasValue ? formatSupport(value) : <Trans>brak danych</Trans>}
        </span>
      </div>
      <div className="group relative h-5 w-full">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1.5 h-2 rounded-sm bg-white"
        />
        {hasValue ? (
          <>
            <div
              aria-hidden="true"
              data-testid="support-slider-fill"
              className={`absolute top-1.5 left-0 h-2 rounded-l-sm ${toneClassNames.fill}`}
              style={{ width: fillWidth }}
            />
            <div
              aria-hidden="true"
              data-testid="support-slider-handle"
              className={`pointer-events-none absolute top-0 size-5 rounded-full border-2 bg-white group-has-[:focus-visible]:outline-2 group-has-[:focus-visible]:outline-offset-2 group-has-[:focus-visible]:outline-solid group-has-[:focus-visible]:outline-gi-primary ${toneClassNames.handle}`}
              style={{ left: handleLeft }}
            />
          </>
        ) : null}
        <input
          type="range"
          aria-labelledby={labelId}
          aria-valuetext={valueText}
          min={scale.min}
          max={scale.max}
          step={scale.step}
          value={current}
          disabled={!hasValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          className="absolute inset-0 m-0 h-full w-full cursor-pointer appearance-none bg-transparent opacity-0 disabled:cursor-default [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:appearance-none [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none"
        />
      </div>
    </div>
  );
};
