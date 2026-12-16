import { useEffect } from "react";
import { AppearanceKindIcon } from "../AppearanceKindIcon/AppearanceKindIcon";
import { getAppearanceKindIconUrl } from "../AppearanceKindIcon/AppearanceKindIcon.constants";
import type { AppearanceKindProps } from "./AppearanceKind.types";

export const AppearanceKind = ({ kind, label }: AppearanceKindProps) => {
  const hasLabel = label.trim() !== "";
  const hasIcon = getAppearanceKindIconUrl(kind) !== null;

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }
    if (!hasLabel) {
      console.warn("AppearanceKind: empty label, nothing is rendered.");
      return;
    }
    if (!hasIcon) {
      console.warn(
        `AppearanceKind: unknown kind "${kind}", no icon is rendered.`,
      );
    }
  }, [hasLabel, hasIcon, kind]);

  if (!hasLabel) {
    return null;
  }

  return (
    <span className="inline-flex max-w-full items-start gap-2">
      <AppearanceKindIcon kind={kind} />
      <span className="min-w-0 py-0.5 text-base leading-5 font-bold wrap-anywhere text-gi-primary">
        {label}
      </span>
    </span>
  );
};
