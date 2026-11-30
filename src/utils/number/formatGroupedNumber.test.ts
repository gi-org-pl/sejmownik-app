import { formatGroupedNumber } from "./formatGroupedNumber";

describe("formatGroupedNumber()", () => {
  describe("given a number up to 999", () => {
    it("leaves it as is", () => {
      expect(formatGroupedNumber(0)).toBe("0");
      expect(formatGroupedNumber(999)).toBe("999");
    });
  });

  describe("given a number above 999", () => {
    it("groups thousands with a non-breaking space", () => {
      expect(formatGroupedNumber(1234)).toBe("1 234");
      expect(formatGroupedNumber(12_345_678)).toBe("12 345 678");
    });
  });

  describe("given a negative number", () => {
    it("keeps the sign and groups the digits", () => {
      expect(formatGroupedNumber(-1234)).toBe("-1 234");
    });
  });

  describe("given a decimal number", () => {
    it("groups only the integer part", () => {
      expect(formatGroupedNumber(1234.5678)).toBe("1 234.5678");
    });
  });
});
