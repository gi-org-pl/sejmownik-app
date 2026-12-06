const SUPPORT_NUMBER_FORMAT = new Intl.NumberFormat("pl-PL", {
  maximumFractionDigits: 1,
});

// "31", "4,9": Polish decimal comma, at most one decimal.
export const formatSupportNumber = (value: number) =>
  SUPPORT_NUMBER_FORMAT.format(value);

// "31%", "4,9%"
export const formatSupport = (value: number) =>
  `${formatSupportNumber(value)}%`;
