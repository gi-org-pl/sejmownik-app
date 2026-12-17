export const isValidCount = (count: unknown): count is number =>
  typeof count === "number" && Number.isInteger(count) && count >= 0;

export const toValidCount = (count: unknown): number =>
  isValidCount(count) ? count : 0;
