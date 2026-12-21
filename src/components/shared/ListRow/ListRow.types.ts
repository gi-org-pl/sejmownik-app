import type { ReactNode } from "react";

export type ListRowSize = "large" | "small";

export type ListRowDate = {
  day: string;
  caption: string;
};

type ListRowCommonProps = {
  title: string;
  href?: string;
  date?: ListRowDate;
  tags?: string[];
  tagsStart?: ReactNode;
  end?: ReactNode;
  as?: "li" | "div";
};

export type ListRowProps = ListRowCommonProps &
  (
    | { size?: "large"; description?: string }
    | { size: "small"; description?: never }
  );
