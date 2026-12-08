import documentIcon from "@/assets/icons/document.svg";
import flagIcon from "@/assets/icons/flag.svg";
import questionIcon from "@/assets/icons/question.svg";
import speechIcon from "@/assets/icons/speech.svg";
import type { RowKindName } from "./RowKind.types";

export const ROW_KIND_ICON_TEST_ID = "row-kind-icon";

export const ROW_KIND_ICON_BY_KIND: Record<RowKindName, string> = {
  debate: speechIcon,
  statement: documentIcon,
  question: questionIcon,
  procedural: flagIcon,
};
