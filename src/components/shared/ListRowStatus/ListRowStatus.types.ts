import type { ReactNode } from "react";

export type ListRowStatusProps =
  | { variant: "icon"; icon: ReactNode; text: string; note?: string }
  | { variant: "twoLines"; text: string; note?: string };
