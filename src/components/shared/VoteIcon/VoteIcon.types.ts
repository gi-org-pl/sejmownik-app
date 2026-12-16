import type { Vote } from "@/types/votes";

export type VoteIconSize = 16 | 24 | 32;

export type VoteIconProps = {
  vote: Vote | null;
  size?: VoteIconSize;
  label?: string;
};

export type VoteIconGlyph = {
  iconUrl: string;
  className: string;
  testId: string;
};

export type VoteIconConfig = {
  circleClassName: string;
  glyph: VoteIconGlyph | null;
};
