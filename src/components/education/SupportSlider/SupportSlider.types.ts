import type { ReactNode } from "react";

// The five party tones plus red for the electoral threshold.
export type SupportSliderTone =
  | "teal"
  | "azure"
  | "sky"
  | "grey"
  | "orange"
  | "red";

export type SupportSliderProps = {
  label: string;
  // Percentage points, e.g. 31 or 4.9. null or not finite = no data.
  value: number | null;
  onChange: (value: number) => void;
  // Any small mark. The slider does not import PartyLogo.
  logo?: ReactNode;
  tone?: SupportSliderTone;
  min?: number;
  max?: number;
  step?: number;
};
