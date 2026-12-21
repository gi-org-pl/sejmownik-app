import type { RowBaseSize } from "./RowBase.types";

export const ROW_BASE_TITLE_CLASS_NAMES: Record<RowBaseSize, string> = {
  large:
    "font-(family-name:--font-heading) text-lg leading-6 font-bold text-gi-primary md:text-xl md:leading-7",
  small: "text-base leading-5 font-bold text-gi-primary",
};

export const ROW_BASE_CONTENT_GAP_CLASS_NAMES: Record<RowBaseSize, string> = {
  large: "gap-3 md:gap-4",
  small: "gap-2",
};

export const ROW_BASE_LINK_ROW_CLASS_NAME =
  "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-solid has-[a:focus-visible]:outline-gi-primary";

export const ROW_BASE_LINK_CLASS_NAME =
  "text-inherit no-underline group-hover:underline after:absolute after:inset-0 focus-visible:outline-none";
