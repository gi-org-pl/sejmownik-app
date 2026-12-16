import { toRomanNumeral } from "./toRomanNumeral";

describe("toRomanNumeral()", () => {
  describe("given Sejm term numbers", () => {
    it("returns their Roman numerals", () => {
      expect(
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(toRomanNumeral),
      ).toEqual([
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII",
        "VIII",
        "IX",
        "X",
        "XI",
        "XII",
      ]);
    });
  });

  describe("given larger numbers", () => {
    it("uses subtractive notation", () => {
      expect(toRomanNumeral(49)).toBe("XLIX");
      expect(toRomanNumeral(1994)).toBe("MCMXCIV");
      expect(toRomanNumeral(3999)).toBe("MMMCMXCIX");
    });
  });

  describe("given a number with no Roman numeral", () => {
    it("returns the number unchanged", () => {
      expect(toRomanNumeral(0)).toBe("0");
      expect(toRomanNumeral(-3)).toBe("-3");
      expect(toRomanNumeral(2.5)).toBe("2.5");
      expect(toRomanNumeral(4000)).toBe("4000");
    });
  });
});
