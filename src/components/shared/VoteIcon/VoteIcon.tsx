import {
  DEFAULT_VOTE_ICON_SIZE,
  getVoteIconConfig,
  VOTE_ICON_CIRCLE_TEST_ID,
  VOTE_ICON_SIZE_CLASS_NAME,
  VOTE_ICON_TEST_ID,
} from "./VoteIcon.constants";
import type { VoteIconProps } from "./VoteIcon.types";

export const VoteIcon = ({
  vote,
  size = DEFAULT_VOTE_ICON_SIZE,
  label,
}: VoteIconProps) => {
  const { circleClassName, glyph } = getVoteIconConfig(vote);
  const accessibilityProps = label
    ? { role: "img", "aria-label": label }
    : { "aria-hidden": true };

  return (
    <svg
      data-testid={VOTE_ICON_TEST_ID}
      viewBox="0 0 24 24"
      fill="none"
      className={`${VOTE_ICON_SIZE_CLASS_NAME[size]} shrink-0`}
      {...accessibilityProps}
    >
      <circle
        data-testid={VOTE_ICON_CIRCLE_TEST_ID}
        cx="12"
        cy="12"
        r="11.5"
        strokeWidth="1"
        className={circleClassName}
      />
      {glyph ? (
        <path
          data-testid={glyph.testId}
          d={glyph.path}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={glyph.className}
        />
      ) : null}
    </svg>
  );
};
