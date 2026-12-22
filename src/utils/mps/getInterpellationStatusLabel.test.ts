import { getInterpellationStatusLabel } from "./getInterpellationStatusLabel";

describe("getInterpellationStatusLabel", () => {
  describe.each([
    ["positive", "Odpowiedź udzielona"],
    ["partial", "Odpowiedź częściowa"],
    ["negative", "Odmowa odpowiedzi"],
  ] as const)("given status %s", (status, label) => {
    it("returns its label", () => {
      expect(getInterpellationStatusLabel(status)).toBe(label);
    });

    it("ignores days", () => {
      expect(getInterpellationStatusLabel(status, 9)).toBe(label);
    });
  });

  describe("given pending with days", () => {
    it.each([
      [1, "Został 1 dzień"],
      [2, "Zostały 2 dni"],
      [5, "Zostało 5 dni"],
      [0, "Zostało 0 dni"],
      [22, "Zostały 22 dni"],
    ])("returns the days left for %i", (days, label) => {
      expect(getInterpellationStatusLabel("pending", days)).toBe(label);
    });
  });

  describe("given overdue with days", () => {
    it.each([
      [1, "Po terminie o 1 dzień"],
      [2, "Po terminie o 2 dni"],
      [29, "Po terminie o 29 dni"],
    ])("returns the days overdue for %i", (days, label) => {
      expect(getInterpellationStatusLabel("overdue", days)).toBe(label);
    });
  });

  describe.each([undefined, -3, 2.5, Number.NaN])("given days %s", (days) => {
    it("returns the pending label without a number", () => {
      expect(getInterpellationStatusLabel("pending", days)).toBe(
        "Oczekuje na odpowiedź",
      );
    });

    it("returns the overdue label without a number", () => {
      expect(getInterpellationStatusLabel("overdue", days)).toBe("Po terminie");
    });
  });
});
