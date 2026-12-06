export const clampToScale = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

// Share of the scale, 0-1. A value outside the scale is clamped.
export const getSliderPosition = (value: number, min: number, max: number) => {
  if (max <= min) return 0;

  return (clampToScale(value, min, max) - min) / (max - min);
};

const countDecimals = (value: number) => {
  if (Number.isInteger(value)) return 0;

  return Math.min(10, value.toString().split(".")[1]?.length ?? 0);
};

// Snaps to the nearest step counted from min and keeps the result inside the
// scale. The result is rounded to the decimals of the step, so 0.1 steps do not
// leave values like 4.8999999999.
export const snapToStep = (
  value: number,
  min: number,
  max: number,
  step: number,
) => {
  const snapped = min + Math.round((value - min) / step) * step;
  const decimals = Math.max(countDecimals(step), countDecimals(min));

  return Number(clampToScale(snapped, min, max).toFixed(decimals));
};
