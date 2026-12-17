const DISPLAY_TIME_ZONE = "Europe/Warsaw";

const ISO_PATTERN =
  /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(Z|[+-]\d{2}:\d{2})?)?$/;

const isCalendarDate = (year: number, month: number, day: number) => {
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
};

const isClockTime = (hours?: string, minutes?: string, seconds?: string) =>
  (hours === undefined || Number(hours) < 24) &&
  (minutes === undefined || Number(minutes) < 60) &&
  (seconds === undefined || Number(seconds) < 60);

export const formatEventDate = (
  isoDate: string,
  locale: string,
): string | null => {
  const match = ISO_PATTERN.exec(isoDate);

  if (!match) {
    return null;
  }

  const [, year, month, day, hours, minutes, seconds, offset] = match;

  if (
    !isCalendarDate(Number(year), Number(month), Number(day)) ||
    !isClockTime(hours, minutes, seconds)
  ) {
    return null;
  }

  const options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
  };

  if (offset) {
    const instant = new Date(isoDate);

    if (Number.isNaN(instant.getTime())) {
      return null;
    }

    return new Intl.DateTimeFormat(locale, {
      ...options,
      timeZone: DISPLAY_TIME_ZONE,
    }).format(instant);
  }

  return new Intl.DateTimeFormat(locale, {
    ...options,
    timeZone: "UTC",
  }).format(new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))));
};
