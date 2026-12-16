import voteAbsentIcon from "@/assets/vectors/vote-absent.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { VoteIcon } from "../VoteIcon/VoteIcon";
import { VOTE_ICON_GLYPH_MASK_CLASS_NAME } from "../VoteIcon/VoteIcon.constants";
import {
  hasInterpellationStatusIcon,
  INTERPELLATION_STATUS_ICON_TEST_ID,
  VOTE_BY_INTERPELLATION_STATUS,
} from "./InterpellationStatusIcon.constants";
import type { InterpellationStatusIconProps } from "./InterpellationStatusIcon.types";

export const InterpellationStatusIcon = ({
  status,
}: InterpellationStatusIconProps) => {
  if (!hasInterpellationStatusIcon(status)) {
    return null;
  }

  return (
    <span
      data-testid={INTERPELLATION_STATUS_ICON_TEST_ID}
      className="flex shrink-0"
      aria-hidden="true"
    >
      {status === "overdue" ? (
        <span className="relative inline-block size-6 shrink-0 align-middle">
          <span className="absolute inset-0 rounded-full border border-gi-red bg-white" />
          <span
            className={`${ICON_MASK_CLASS_NAME} absolute inset-0 ${VOTE_ICON_GLYPH_MASK_CLASS_NAME[24]} text-gi-red forced-colors:bg-[color:CanvasText]`}
            style={getIconMaskStyle(voteAbsentIcon)}
          />
        </span>
      ) : (
        <VoteIcon vote={VOTE_BY_INTERPELLATION_STATUS[status]} />
      )}
    </span>
  );
};
