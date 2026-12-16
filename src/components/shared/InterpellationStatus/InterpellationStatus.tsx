import { useEffect } from "react";
import { InterpellationStatusIcon } from "../InterpellationStatusIcon/InterpellationStatusIcon";
import { hasInterpellationStatusIcon } from "../InterpellationStatusIcon/InterpellationStatusIcon.constants";
import type { InterpellationStatusProps } from "./InterpellationStatus.types";

export const InterpellationStatus = ({
  status,
  label,
}: InterpellationStatusProps) => {
  const hasLabel = label.trim() !== "";
  const hasIcon = hasInterpellationStatusIcon(status);

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }
    if (!hasLabel) {
      console.warn("InterpellationStatus: empty label, nothing is rendered.");
      return;
    }
    if (!hasIcon) {
      console.warn(
        `InterpellationStatus: unknown status "${status}", no icon is rendered.`,
      );
    }
  }, [hasLabel, hasIcon, status]);

  if (!hasLabel) {
    return null;
  }

  return (
    <span className="inline-flex max-w-full items-start gap-2">
      <InterpellationStatusIcon status={status} />
      <span className="min-w-0 py-0.5 text-base leading-5 font-bold wrap-anywhere text-gi-primary">
        {label}
      </span>
    </span>
  );
};
