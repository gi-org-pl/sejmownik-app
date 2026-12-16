import documentIcon from "@/assets/icons/document.svg";
import flagIcon from "@/assets/icons/flag.svg";
import questionIcon from "@/assets/icons/question.svg";
import speechIcon from "@/assets/icons/speech.svg";
import type { AppearanceKindName } from "../AppearanceKind/AppearanceKind.types";

export const APPEARANCE_KIND_ICON_TEST_ID = "appearance-kind-icon";

export const APPEARANCE_KIND_ICON_BY_KIND: Record<AppearanceKindName, string> =
  {
    debate: speechIcon,
    statement: documentIcon,
    question: questionIcon,
    procedural: flagIcon,
  };

export const getAppearanceKindIconUrl = (kind: AppearanceKindName) =>
  Object.hasOwn(APPEARANCE_KIND_ICON_BY_KIND, kind)
    ? APPEARANCE_KIND_ICON_BY_KIND[kind]
    : null;
