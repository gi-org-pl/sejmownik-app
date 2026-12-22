import { isBlank } from "./isBlank";

describe("isBlank", () => {
  describe.each([undefined, null, "", "   ", "\n\t"])("given %j", (text) => {
    it("returns true", () => {
      expect(isBlank(text)).toBe(true);
    });
  });

  describe.each(["a", "  Za  ", "0"])("given %j", (text) => {
    it("returns false", () => {
      expect(isBlank(text)).toBe(false);
    });
  });
});
