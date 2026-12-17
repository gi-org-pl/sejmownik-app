import type {
  MpProfileTermsLabelPosition,
  MpProfileTermsSize,
} from "./MpProfileTerms.types";

export const MP_PROFILE_TERMS_LABEL_POSITIONS = [
  "top",
  "start",
  "responsive",
] as const;

export const MP_PROFILE_TERMS_SIZES = ["large", "small", "responsive"] as const;

export const DEFAULT_MP_PROFILE_TERMS_LABEL_POSITION: MpProfileTermsLabelPosition =
  "responsive";

export const DEFAULT_MP_PROFILE_TERMS_SIZE: MpProfileTermsSize = "responsive";

export const MP_PROFILE_TERMS_LAYOUT_CLASS_NAME: Record<
  MpProfileTermsLabelPosition,
  string
> = {
  top: "flex-col items-start gap-2",
  start: "flex-row items-center gap-3",
  responsive: "flex-col items-start gap-2 md:flex-row md:items-center md:gap-3",
};

export const MP_PROFILE_TERMS_CIRCLE_SIZE_CLASS_NAME: Record<
  MpProfileTermsSize,
  string
> = {
  large: "size-10",
  small: "size-8",
  responsive:
    "size-[clamp(2rem,calc((100cqi_+_(var(--terms)_-_1)_*_0.375rem)_/_var(--terms)),2.5rem)]",
};

export const MP_PROFILE_TERMS_CURRENT_CIRCLE_CLASS_NAME =
  "bg-gi-light-primary text-white";

export const MP_PROFILE_TERMS_PAST_CIRCLE_CLASS_NAME =
  "bg-gi-ash text-gi-light-primary";

export const MP_PROFILE_TERMS_ROW_WIDTH_CLASS_NAME =
  "w-[calc(var(--terms)_*_2.5rem_-_(var(--terms)_-_1)_*_0.375rem)]";
