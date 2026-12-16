const ROMAN_NUMERAL_VALUES: [number, string][] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

const MAX_ROMAN_NUMERAL = 3999;

export const toRomanNumeral = (value: number): string => {
  if (!Number.isInteger(value) || value < 1 || value > MAX_ROMAN_NUMERAL) {
    return String(value);
  }

  let rest = value;

  return ROMAN_NUMERAL_VALUES.reduce((numeral, [arabic, roman]) => {
    const count = Math.floor(rest / arabic);
    rest -= count * arabic;
    return numeral + roman.repeat(count);
  }, "");
};
