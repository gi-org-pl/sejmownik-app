import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import type { AppearanceKindName } from "@/components/shared/AppearanceKindIcon/AppearanceKindIcon.types";

export const APPEARANCE_KIND_LABELS: Record<
  AppearanceKindName,
  MessageDescriptor
> = {
  debate: msg`Debata`,
  statement: msg`Oświadczenie`,
  question: msg`Pytanie`,
  procedural: msg`Sprawa formalna`,
};
