import { useEffect } from "react";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import {
  INTERPELLATION_STATUS_ICON_BY_STATUS,
  INTERPELLATION_STATUS_ICON_TEST_ID,
} from "./InterpellationStatus.constants";
import type { InterpellationStatusProps } from "./InterpellationStatus.types";

export const InterpellationStatus = ({
  status,
  label,
}: InterpellationStatusProps) => {
  const hasLabel = label.trim() !== "";
  const icon = Object.hasOwn(INTERPELLATION_STATUS_ICON_BY_STATUS, status)
    ? INTERPELLATION_STATUS_ICON_BY_STATUS[status]
    : null;

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }
    if (!hasLabel) {
      console.warn("InterpellationStatus: empty label, nothing is rendered.");
      return;
    }
    if (!icon) {
      console.warn(
        `InterpellationStatus: unknown status "${status}", no icon is rendered.`,
      );
    }
  }, [hasLabel, icon, status]);

  if (!hasLabel) {
    return null;
  }

  return (
    <span className="inline-flex max-w-full items-start gap-2">
      {icon ? (
        <span
          data-testid={INTERPELLATION_STATUS_ICON_TEST_ID}
          className={`relative size-6 shrink-0 rounded-full ${icon.className}`}
          aria-hidden="true"
        >
          <span
            className={`${ICON_MASK_CLASS_NAME} absolute inset-0 ${icon.maskClassName} forced-colors:bg-[color:CanvasText]`}
            style={getIconMaskStyle(icon.iconUrl)}
          />
        </span>
      ) : null}
      <span className="min-w-0 py-0.5 text-base leading-5 font-bold wrap-anywhere text-gi-primary">
        {label}
      </span>
    </span>
  );
};
