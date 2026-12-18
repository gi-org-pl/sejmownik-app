import { VOTE_HERO_TIME_ZONE } from "../VoteHero.constants";

const DATE_TIME_PATTERN =
  /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(Z|[+-]\d{2}:\d{2})?$/;

export type VotingDateTime = {
  instant: Date;
  timeZone: string;
};

export const parseVotingDateTime = (value: string): VotingDateTime | null => {
  const match = DATE_TIME_PATTERN.exec(value);

  if (!match) {
    return null;
  }

  const [, year, month, day, hours, minutes, seconds = "0", offset] = match;
  const wallClock = new Date(
    Date.UTC(
      Number(year),
      Number(month) - 1,
      Number(day),
      Number(hours),
      Number(minutes),
      Number(seconds),
    ),
  );
  const isConsistent =
    wallClock.getUTCFullYear() === Number(year) &&
    wallClock.getUTCMonth() === Number(month) - 1 &&
    wallClock.getUTCDate() === Number(day) &&
    wallClock.getUTCHours() === Number(hours) &&
    wallClock.getUTCMinutes() === Number(minutes) &&
    wallClock.getUTCSeconds() === Number(seconds);

  if (!isConsistent) {
    return null;
  }

  if (!offset) {
    return { instant: wallClock, timeZone: "UTC" };
  }

  return { instant: new Date(value), timeZone: VOTE_HERO_TIME_ZONE };
};
