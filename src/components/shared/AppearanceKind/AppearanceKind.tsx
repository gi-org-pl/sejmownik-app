import { useEffect } from "react";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import {
  APPEARANCE_KIND_ICON_BY_KIND,
  APPEARANCE_KIND_ICON_TEST_ID,
} from "./AppearanceKind.constants";
import type { AppearanceKindProps } from "./AppearanceKind.types";

export const AppearanceKind = ({ kind, label }: AppearanceKindProps) => {
  const hasLabel = label.trim() !== "";
  const iconUrl = Object.hasOwn(APPEARANCE_KIND_ICON_BY_KIND, kind)
    ? APPEARANCE_KIND_ICON_BY_KIND[kind]
    : null;

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }
    if (!hasLabel) {
      console.warn("AppearanceKind: empty label, nothing is rendered.");
      return;
    }
    if (!iconUrl) {
      console.warn(
        `AppearanceKind: unknown kind "${kind}", no icon is rendered.`,
      );
    }
  }, [hasLabel, iconUrl, kind]);

  if (!hasLabel) {
    return null;
  }

  return (
    <span className="inline-flex max-w-full items-start gap-2">
      {iconUrl ? (
        <span
          data-testid={APPEARANCE_KIND_ICON_TEST_ID}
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
