import { i18n } from "@lingui/core";
import { APPEARANCE_KIND_LABELS } from "./mps";

describe("appearance kind labels", () => {
  describe("given every AppearanceKindName", () => {
    it.each([
      ["debate", "Debata"],
      ["statement", "Oświadczenie"],
      ["question", "Pytanie"],
      ["procedural", "Sprawa formalna"],
    ] as const)("labels %s as %s", (kind, label) => {
      expect(i18n._(APPEARANCE_KIND_LABELS[kind])).toBe(label);
    });
  });
});
