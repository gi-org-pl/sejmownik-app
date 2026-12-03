export const MIN_VISIBLE_SHARE = 0.02;

export const isValidValue = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value >= 0;

const sum = (numbers: number[]): number =>
  numbers.reduce((total, number) => total + number, 0);

const raiseToMinimum = (shares: number[], minimum: number): number[] => {
  const isSmall = (share: number) => share > 0 && share <= minimum;
  const smallTotal = shares.filter(isSmall).length * minimum;
  const largeTotal = sum(shares.filter((share) => share > minimum));
  const scale = (1 - smallTotal) / largeTotal;
  const scaled = shares.map((share) => {
    if (share === 0) {
      return 0;
    }

    return isSmall(share) ? minimum : share * scale;
  });

  return scaled.some((share) => share > 0 && share < minimum)
    ? raiseToMinimum(scaled, minimum)
    : scaled;
};

export const getSegmentShares = (values: number[]): number[] => {
  const weights = values.map((value) => (isValidValue(value) ? value : 0));
  const total = sum(weights);

  if (total === 0) {
    return [];
  }

  const visibleCount = weights.filter((weight) => weight > 0).length;
  const minimum = Math.min(MIN_VISIBLE_SHARE, 1 / (visibleCount + 1));

  return raiseToMinimum(
    weights.map((weight) => weight / total),
    minimum,
  );
};
