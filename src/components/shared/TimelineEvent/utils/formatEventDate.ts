const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const ISO_PATTERN = /^\d{4}-\d{2}-\d{2}(T.+)?$/;

export const formatEventDate = (
  isoDate: string,
  locale: string,
): string | null => {
  if (!ISO_PATTERN.test(isoDate)) {
    return null;
  }

  const parsed = new Date(isoDate);

  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: DATE_ONLY_PATTERN.test(isoDate) ? "UTC" : "Europe/Warsaw",
  }).format(parsed);
};
