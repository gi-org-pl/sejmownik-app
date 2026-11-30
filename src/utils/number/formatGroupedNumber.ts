const THOUSANDS_PATTERN = /\B(?=(\d{3})+(?!\d))/g;
const INTEGER_PART_PATTERN = /^-?\d+/;
const NON_BREAKING_SPACE = " ";

export const formatGroupedNumber = (value: number): string =>
  String(value).replace(INTEGER_PART_PATTERN, (integerPart) =>
    integerPart.replace(THOUSANDS_PATTERN, NON_BREAKING_SPACE),
  );
