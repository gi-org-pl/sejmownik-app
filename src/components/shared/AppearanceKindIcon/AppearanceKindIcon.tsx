import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import {
  APPEARANCE_KIND_ICON_TEST_ID,
  getAppearanceKindIconUrl,
} from "./AppearanceKindIcon.constants";
import type { AppearanceKindIconProps } from "./AppearanceKindIcon.types";

export const AppearanceKindIcon = ({ kind }: AppearanceKindIconProps) => {
  const iconUrl = getAppearanceKindIconUrl(kind);

  if (!iconUrl) {
    return null;
  }

  return (
    <span
      data-testid={APPEARANCE_KIND_ICON_TEST_ID}
      className="relative block size-6 shrink-0 rounded-full bg-gi-ash text-gi-light-primary"
      aria-hidden="true"
    >
      <span
        className={`${ICON_MASK_CLASS_NAME} absolute inset-0 forced-colors:bg-[color:CanvasText]`}
        style={getIconMaskStyle(iconUrl)}
      />
    </span>
  );
};
