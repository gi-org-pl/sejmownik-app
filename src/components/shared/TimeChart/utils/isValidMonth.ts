const MONTH_PATTERN = /^(19|20)\d{2}-(0[1-9]|1[0-2])$/;

export const isValidMonth = (month: string): boolean =>
  MONTH_PATTERN.test(month);
