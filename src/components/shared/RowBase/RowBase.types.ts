import type { ReactNode } from "react";

export type RowBaseSize = "large" | "small";

export type RowBaseDate = {
  day: string;
  caption: string;
};

type RowBaseCommonProps = {
  title: string;
  href?: string;
  date?: RowBaseDate;
  tags?: string[];
  tagsStart?: ReactNode;
  end?: ReactNode;
  as?: "li" | "div";
};

export type RowBaseProps = RowBaseCommonProps &
  (
    | { size?: "large"; description?: string }
    | { size: "small"; description?: never }
  );
