import type {
  MpProfileTermsLabelPosition,
  MpProfileTermsSize,
} from "./MpProfileTerms.types";

export const MP_PROFILE_TERMS_LABEL_POSITIONS: MpProfileTermsLabelPosition[] = [
  "top",
  "start",
  "responsive",
];

export const MP_PROFILE_TERMS_SIZES: MpProfileTermsSize[] = [
  "large",
  "small",
  "responsive",
];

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
  responsive: "size-8 md:size-10",
};

export const MP_PROFILE_TERMS_CURRENT_CIRCLE_CLASS_NAME =
  "bg-gi-light-primary text-white";

export const MP_PROFILE_TERMS_PAST_CIRCLE_CLASS_NAME =
  "bg-gi-ash text-gi-light-primary";
