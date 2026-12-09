import { useEffect } from "react";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import {
  ROW_KIND_ICON_BY_KIND,
  ROW_KIND_ICON_TEST_ID,
} from "./RowKind.constants";
import type { RowKindProps } from "./RowKind.types";

export const RowKind = ({ kind, label }: RowKindProps) => {
  const hasLabel = label.trim() !== "";
  const iconUrl = Object.hasOwn(ROW_KIND_ICON_BY_KIND, kind)
    ? ROW_KIND_ICON_BY_KIND[kind]
    : null;

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }
    if (!hasLabel) {
      console.warn("RowKind: empty label, nothing is rendered.");
      return;
    }
    if (!iconUrl) {
      console.warn(`RowKind: unknown kind "${kind}", no icon is rendered.`);
    }
  }, [hasLabel, iconUrl, kind]);

  if (!hasLabel) {
    return null;
  }

  return (
    <span className="inline-flex max-w-full items-start gap-2">
      {iconUrl ? (
        <span
          data-testid={ROW_KIND_ICON_TEST_ID}
          className="relative size-6 shrink-0 rounded-full bg-gi-ash text-gi-light-primary"
          aria-hidden="true"
        >
          <span
            className={`${ICON_MASK_CLASS_NAME} absolute inset-0 forced-colors:bg-[color:CanvasText]`}
            style={getIconMaskStyle(iconUrl)}
          />
        </span>
      ) : null}
      <span className="min-w-0 py-0.5 text-base leading-5 font-bold wrap-anywhere text-gi-primary">
        {label}
      </span>
    </span>
  );
};
