import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { CIRCLE_ICON_MASK_CLASS_NAME } from "./CircleIcon.constants";
import type { CircleIconProps } from "./CircleIcon.types";

export const CircleIcon = ({
  iconUrl,
  forcedColor = "text",
  testId,
}: CircleIconProps) => (
  <span
    aria-hidden="true"
    data-testid={testId}
    className="flex size-6 shrink-0 rounded-full bg-gi-ash text-gi-light-primary"
  >
    <span
      className={`${CIRCLE_ICON_MASK_CLASS_NAME[forcedColor]} size-6 mask-contain`}
      style={getIconMaskStyle(iconUrl)}
    />
  </span>
);
