import {
  ARROW_BUTTON_BASE_CLASS_NAME,
  ARROW_BUTTON_HOVER_CLASS_NAMES,
  ARROW_BUTTON_ICON_CLASS_NAME,
  ARROW_BUTTON_INTERACTIVE_CLASS_NAME,
  ARROW_BUTTON_TONE_CLASS_NAMES,
} from "@/components/shared/ArrowButton/ArrowButton.constants";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import type {
  SectionHeaderArrowDirection,
  SectionHeaderNavigation,
} from "./SectionHeader.types";

export const NO_NAVIGATION: SectionHeaderNavigation = { type: "none" };

export const SECTION_HEADER_ARROW_CLASS_NAME = `${ARROW_BUTTON_BASE_CLASS_NAME} ${ARROW_BUTTON_TONE_CLASS_NAMES.light} ${ARROW_BUTTON_HOVER_CLASS_NAMES.light} ${ARROW_BUTTON_INTERACTIVE_CLASS_NAME} disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent`;

export const SECTION_HEADER_ICON_CLASS_NAME = `${BUTTON_ICON_MASK_CLASS_NAME} ${ARROW_BUTTON_ICON_CLASS_NAME}`;

export const SECTION_HEADER_ICON_DIRECTION_CLASS_NAMES: Record<
  SectionHeaderArrowDirection,
  string
> = {
  previous: "rotate-180",
  next: "",
};

export const SECTION_HEADER_TITLE_CLASS_NAME =
  "m-0 py-1 font-(family-name:--font-heading) text-[32px] leading-10 font-bold wrap-break-word text-gi-primary";
