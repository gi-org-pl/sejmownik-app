import { formatSupport, formatSupportNumber } from "./formatSupport";

describe("formatSupport()", () => {
  it("formats a whole number without decimals", () => {
    expect(formatSupport(31)).toBe("31%");
    expect(formatSupport(0)).toBe("0%");
    expect(formatSupport(100)).toBe("100%");
  });

  it("formats one decimal with a comma", () => {
    expect(formatSupport(4.9)).toBe("4,9%");
    expect(formatSupport(12.5)).toBe("12,5%");
  });

  it("keeps at most one decimal", () => {
    expect(formatSupport(4.94)).toBe("4,9%");
    expect(formatSupport(4.96)).toBe("5%");
  });

  it("drops a trailing zero decimal", () => {
    expect(formatSupport(5.0)).toBe("5%");
  });
});

describe("formatSupportNumber()", () => {
  it("formats the number without the percent sign", () => {
    expect(formatSupportNumber(31)).toBe("31");
    expect(formatSupportNumber(4.9)).toBe("4,9");
  });
});
