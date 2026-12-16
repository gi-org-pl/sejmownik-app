import type { ReactNode } from "react";

export type RowAsideProps =
  | { variant: "icon"; icon: ReactNode; text: string; note?: string }
  | { variant: "twoLines"; text: string; note?: string }
  | { variant: "value"; text: string; note?: string };
