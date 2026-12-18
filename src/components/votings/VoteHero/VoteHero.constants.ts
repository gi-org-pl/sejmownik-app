import type { Vote } from "@/types/votes";
import type { VoteHeroResult } from "./VoteHero.types";

export const VOTE_HERO_TEST_IDS = {
  meta: "vote-hero-meta",
} as const;

export const VOTE_HERO_TIME_ZONE = "Europe/Warsaw";

export const VOTE_HERO_VOTE_BY_RESULT: Record<VoteHeroResult, Vote> = {
  passed: "yes",
  rejected: "no",
};

export const VOTE_HERO_DATE_OPTIONS: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "long",
  year: "numeric",
};

export const VOTE_HERO_TIME_OPTIONS: Intl.DateTimeFormatOptions = {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
};
