import {
  BUTTON_ICON_MASK_CLASS_NAME,
  ICON_MASK_CLASS_NAME,
  LINK_ICON_MASK_CLASS_NAME,
} from "@/constants/icon";
import type { CircleIconForcedColor } from "./CircleIcon.types";

export const CIRCLE_ICON_MASK_CLASS_NAME: Record<
  CircleIconForcedColor,
  string
> = {
  link: LINK_ICON_MASK_CLASS_NAME,
  button: BUTTON_ICON_MASK_CLASS_NAME,
  text: `${ICON_MASK_CLASS_NAME} forced-colors:bg-[color:CanvasText]`,
};
