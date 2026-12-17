import type { PillTabVariant } from "./PillTab.types";

export const PILL_TAB_BASE_CLASS_NAME =
  "inline-flex max-w-full items-center gap-2 rounded-full px-4 py-2.25 text-left text-base leading-5 font-bold wrap-anywhere";

export const PILL_TAB_INTERACTIVE_CLASS_NAME =
  "cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gi-primary";

export const PILL_TAB_VARIANT_CLASS_NAMES: Record<PillTabVariant, string> = {
  active: "border border-gi-primary bg-gi-primary text-white",
  inactive: "border border-gi-primary/20 bg-white text-gi-primary",
  white: "border border-transparent bg-white text-gi-primary",
};

export const PILL_TAB_HOVER_CLASS_NAMES: Record<PillTabVariant, string> = {
  active: "hover:border-gi-primary-hover hover:bg-gi-primary-hover",
  inactive: "hover:bg-gi-ash",
  white: "hover:bg-gi-ash",
};

export const PILL_TAB_COUNT_CLASS_NAMES: Record<PillTabVariant, string> = {
  active: "text-white/70",
  inactive: "text-gi-primary/70",
  white: "text-gi-primary/70",
};
