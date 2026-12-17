import { CircleIcon } from "@/components/shared/CircleIcon/CircleIcon";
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
    <CircleIcon
      iconUrl={iconUrl}
      forcedColor="text"
      testId={APPEARANCE_KIND_ICON_TEST_ID}
    />
  );
};
