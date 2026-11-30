import { Trans } from "@lingui/react/macro";
import { useEffect } from "react";
import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import usersIcon from "@/assets/icons/users.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { AuthorshipTypeProps } from "./AuthorshipType.types";

const LINE_CLASS_NAME = "flex items-start gap-2";

export const AuthorshipType = ({
  submitter,
  onClick,
  expanded,
  ariaControls,
}: AuthorshipTypeProps) => {
  const hasSubmitter = Boolean(submitter?.trim());
  const isButton = onClick !== undefined;
  const hasIgnoredExpanded = expanded !== undefined && !isButton;

  useEffect(() => {
    if (!import.meta.env.DEV || hasSubmitter) {
      return;
    }
    console.warn("AuthorshipType: missing submitter, nothing is rendered.");
  }, [hasSubmitter]);

  useEffect(() => {
    if (!import.meta.env.DEV || !hasIgnoredExpanded) {
      return;
    }
    console.warn("AuthorshipType: expanded is ignored without onClick.");
  }, [hasIgnoredExpanded]);

  if (!hasSubmitter) {
    return null;
  }

  const content = (
    <>
      <span
        aria-hidden="true"
        data-testid="authorship-type-icon"
        className="flex size-6 shrink-0 rounded-full bg-gi-ash text-gi-light-primary"
      >
        <span
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-6 mask-contain`}
          style={getIconMaskStyle(usersIcon)}
        />
      </span>
      <span className="min-w-0 py-1 text-sm leading-4 break-words">
        <span className="text-gi-dark-gray">
          <Trans>Wnioskodawca:</Trans>
        </span>{" "}
        <strong className="font-bold text-gi-primary">{submitter}</strong>
      </span>
    </>
  );

  if (!isButton) {
    return <p className={LINE_CLASS_NAME}>{content}</p>;
  }

  const isExpanded = expanded ?? false;

  return (
    <button
      type="button"
      aria-expanded={isExpanded}
      aria-controls={ariaControls}
      onClick={() => onClick()}
      className={`${LINE_CLASS_NAME} cursor-pointer text-left ${FOCUS_CLASS_NAME}`}
    >
      {content}
      <span className="flex size-6 shrink-0 items-center justify-center text-gi-light-primary">
        <span
          aria-hidden="true"
          data-testid="authorship-type-chevron"
          className={`${BUTTON_ICON_MASK_CLASS_NAME} h-4 w-3 mask-contain${isExpanded ? " rotate-180" : ""}`}
          style={getIconMaskStyle(chevronDownIcon)}
        />
      </span>
    </button>
  );
};
