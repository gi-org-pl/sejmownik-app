import { VOTE_HERO_TIME_ZONE } from "../VoteHero.constants";
import { parseVotingDateTime } from "./parseVotingDateTime";

describe("parseVotingDateTime", () => {
  describe("given a date-time with an offset", () => {
    it("returns the instant to show in the Warsaw time zone", () => {
      expect(parseVotingDateTime("2026-10-08T11:42:00+02:00")).toEqual({
        instant: new Date("2026-10-08T09:42:00Z"),
        timeZone: VOTE_HERO_TIME_ZONE,
      });
    });
  });

  describe("given a date-time without an offset", () => {
    it("keeps it as the Warsaw wall-clock time", () => {
      expect(parseVotingDateTime("2026-10-08T11:42:31.120")).toEqual({
        instant: new Date("2026-10-08T11:42:31Z"),
        timeZone: "UTC",
      });
    });
  });

  describe("given an invalid value", () => {
    it.each([
      "",
      "nie-data",
      "2026-10-08",
      "2026-02-31T10:00",
      "2026-10-08T24:00",
      "2026-10-08T11:60",
      "2026-10-08T11:42:00+2",
    ])("returns null for %j", (value) => {
      expect(parseVotingDateTime(value)).toBeNull();
    });
  });
});
