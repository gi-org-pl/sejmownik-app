import type {
  MP_PROFILE_TERMS_LABEL_POSITIONS,
  MP_PROFILE_TERMS_SIZES,
} from "./MpProfileTerms.constants";

export type MpProfileTermsLabelPosition =
  (typeof MP_PROFILE_TERMS_LABEL_POSITIONS)[number];

export type MpProfileTermsSize = (typeof MP_PROFILE_TERMS_SIZES)[number];

export type MpProfileTermsProps = {
  terms: number[];
  currentTermNumber: number;
  labelPosition?: MpProfileTermsLabelPosition;
  size?: MpProfileTermsSize;
};
