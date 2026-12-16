export type MpTerm = {
  number: number;
  roman: string;
};

export type MpProfileTermsLabelPosition = "top" | "start" | "responsive";

export type MpProfileTermsSize = "large" | "small" | "responsive";

export type MpProfileTermsProps = {
  terms: MpTerm[];
  currentTermNumber: number;
  labelPosition?: MpProfileTermsLabelPosition;
  size?: MpProfileTermsSize;
};
