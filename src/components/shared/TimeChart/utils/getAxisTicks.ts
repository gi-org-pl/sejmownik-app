const MAX_UNIT_STEP_VALUE = 5;
const MAX_INTERVALS = 5;
const STEP_FACTORS = [1, 2, 5];

const getStep = (max: number): number => {
  if (max <= MAX_UNIT_STEP_VALUE) {
    return 1;
  }

  for (let magnitude = 1; ; magnitude *= 10) {
    for (const factor of STEP_FACTORS) {
      if (Math.ceil(max / (factor * magnitude)) <= MAX_INTERVALS) {
        return factor * magnitude;
      }
    }
  }
};

export const getAxisTicks = (max: number): number[] => {
  const highest = Number.isFinite(max) && max > 0 ? Math.ceil(max) : 1;
  const step = getStep(highest);

  return Array.from(
    { length: Math.ceil(highest / step) + 1 },
    (_, index) => index * step,
  );
};
