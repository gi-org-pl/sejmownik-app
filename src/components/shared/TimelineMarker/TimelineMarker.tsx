import { useEffect } from "react";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import {
  TIMELINE_MARKER_CONFIG,
  TIMELINE_MARKER_TEST_IDS,
} from "./TimelineMarker.constants";
import type { TimelineMarkerProps } from "./TimelineMarker.types";

export const TimelineMarker = ({ state }: TimelineMarkerProps) => {
  const isKnown = Object.hasOwn(TIMELINE_MARKER_CONFIG, state);

  useEffect(() => {
    if (import.meta.env.DEV && !isKnown) {
      console.warn(
        `TimelineMarker: unknown state "${String(state)}", rendering pending`,
      );
    }
  }, [isKnown, state]);

  const { className, glyph, hasDot } =
    TIMELINE_MARKER_CONFIG[isKnown ? state : "pending"];

  return (
    <span
      aria-hidden="true"
      data-testid={TIMELINE_MARKER_TEST_IDS.root}
      data-state={isKnown ? state : "pending"}
      className={`relative inline-flex size-6 shrink-0 items-center justify-center rounded-full ${className}`}
    >
      {glyph ? (
        <span
          data-testid={TIMELINE_MARKER_TEST_IDS.glyph}
          className={`${ICON_MASK_CLASS_NAME} size-full text-white ${glyph.maskSizeClassName}`}
          style={getIconMaskStyle(glyph.iconUrl)}
        />
      ) : null}
      {hasDot ? (
        <span
          data-testid={TIMELINE_MARKER_TEST_IDS.dot}
          className="size-2.5 rounded-full bg-gi-secondary"
        />
      ) : null}
    </span>
  );
};
