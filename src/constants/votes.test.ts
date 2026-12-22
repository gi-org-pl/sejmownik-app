import { i18n } from "@lingui/core";
import { ATTENDANCE_LABELS, getVoteLabel, VOTE_LABELS, VOTES } from "./votes";

describe("vote labels", () => {
  describe("given every Vote", () => {
    it.each([
      ["yes", "Za"],
      ["no", "Przeciw"],
      ["abstain", "Wstrzymał się"],
      ["absent", "Nie głosował"],
    ] as const)("labels %s as %s", (vote, label) => {
      expect(i18n._(VOTE_LABELS[vote])).toBe(label);
      expect(i18n._(getVoteLabel(vote))).toBe(label);
    });

    it("covers all votes", () => {
      expect(Object.keys(VOTE_LABELS).sort()).toEqual([...VOTES].sort());
    });
  });

  describe("given a null vote", () => {
    it('returns "brak danych"', () => {
      expect(i18n._(getVoteLabel(null))).toBe("brak danych");
    });
  });

  describe("given attendance", () => {
    it.each([
      ["present", "Obecna"],
      ["absent", "Nieobecna"],
    ] as const)("labels %s as %s", (attendance, label) => {
      expect(i18n._(ATTENDANCE_LABELS[attendance])).toBe(label);
    });
  });
});
