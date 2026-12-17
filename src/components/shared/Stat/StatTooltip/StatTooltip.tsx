import { Tooltip } from "@gi-org-pl/athena";
import { type KeyboardEvent, type PointerEvent, useState } from "react";
import type { StatTooltipProps } from "./StatTooltip.types";

export const STAT_TOOLTIP_TEST_IDS = {
  trigger: "stat-tooltip-trigger",
} as const;

export const StatTooltip = ({
  text,
  className,
  children,
}: StatTooltipProps) => {
  const [isPinned, setIsPinned] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  if (!text) {
    return (
      <div aria-hidden="true" className={className}>
        {children}
      </div>
    );
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === "Escape") {
      setIsPinned(false);
      setIsHovered(false);
      setIsFocused(false);
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === "mouse") {
      setIsHovered(true);
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    setIsPinned(false);
  };

  return (
    <Tooltip
      content={text}
      open={isPinned || isHovered || isFocused}
      role="img"
      tabIndex={0}
      aria-label={text}
      data-testid={STAT_TOOLTIP_TEST_IDS.trigger}
      className={`cursor-default rounded-sm outline-offset-2 focus-visible:outline-2 focus-visible:outline-gi-primary ${className ?? ""}`}
      onClick={() => setIsPinned((pinned) => !pinned)}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      {children}
    </Tooltip>
  );
};
