import { useEffect } from "react";
import type { RowTagProps } from "./RowTag.types";

export const RowTag = ({ children }: RowTagProps) => {
  const hasText = children.trim() !== "";

  useEffect(() => {
    if (!import.meta.env.DEV || hasText) {
      return;
    }
    console.warn("RowTag: empty text, nothing is rendered.");
  }, [hasText]);

  if (!hasText) {
    return null;
  }

  return (
    <span className="inline-block w-fit max-w-full rounded-full border border-gi-light-gray-dark px-2 py-1 text-xs leading-3.5 font-normal wrap-anywhere text-gi-dark-gray">
      {children}
    </span>
  );
};
