import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import {
  DEFAULT_VOTE_ICON_SIZE,
  getVoteIconConfig,
  VOTE_ICON_CIRCLE_TEST_ID,
  VOTE_ICON_GLYPH_MASK_CLASS_NAME,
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
    <span
      data-testid={VOTE_ICON_TEST_ID}
      className={`relative inline-block shrink-0 align-middle ${VOTE_ICON_SIZE_CLASS_NAME[size]}`}
      {...accessibilityProps}
    >
      <span
        data-testid={VOTE_ICON_CIRCLE_TEST_ID}
        className={`absolute inset-0 rounded-full ${circleClassName}`}
      />
      {glyph ? (
        <span
          data-testid={glyph.testId}
          className={`${ICON_MASK_CLASS_NAME} absolute inset-0 ${VOTE_ICON_GLYPH_MASK_CLASS_NAME[size]} ${glyph.className}`}
          style={getIconMaskStyle(glyph.iconUrl)}
        />
      ) : null}
    </span>
  );
};
