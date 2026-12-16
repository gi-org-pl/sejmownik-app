import { isBlank } from "./isBlank";

describe("isBlank", () => {
  describe("given no text, an empty or a whitespace-only string", () => {
    it.each([undefined, "", "   ", "\n\t"])("returns true for %j", (text) => {
      expect(isBlank(text)).toBe(true);
    });
  });

  describe("given text with content", () => {
    it.each(["Za", "  Za  "])("returns false for %j", (text) => {
      expect(isBlank(text)).toBe(false);
    });
  });
});
