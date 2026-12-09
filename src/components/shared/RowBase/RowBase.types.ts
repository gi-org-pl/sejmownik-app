import type { ReactNode } from "react";

export type RowBaseProps = {
  title: string;
  value?: string;
  end?: ReactNode;
  as?: "li" | "div";
} & ({ tags?: string[]; caption?: never } | { caption: string; tags?: never });
