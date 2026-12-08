import { Trans } from "@lingui/react/macro";
import { useEffect } from "react";
import linkIcon from "@/assets/icons/link.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import {
  ICON_MASK_CLASS_NAME,
  LINK_ICON_MASK_CLASS_NAME,
} from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { SourceLinkProps } from "./SourceLink.types";

const ROOT_CLASS_NAME =
  "flex w-fit max-w-full items-start gap-2 text-sm leading-4 font-normal text-gi-dark-gray";

const PLAIN_ICON_MASK_CLASS_NAME = `${ICON_MASK_CLASS_NAME} forced-colors:bg-[color:CanvasText]`;

const isAbsoluteHttpUrl = (url: string) =>
  /^https?:\/\//i.test(url) && URL.canParse(url);

export const SourceLink = ({ text, href }: SourceLinkProps) => {
  const hasText = text.trim() !== "";
  const isLink = href !== undefined && isAbsoluteHttpUrl(href);
  const hasInvalidHref = href !== undefined && !isLink;

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }

    if (!hasText) {
      console.warn("SourceLink: text is empty, nothing is rendered");
    } else if (hasInvalidHref) {
      console.warn(
        `SourceLink: href "${href}" is not an absolute http(s) URL, rendering plain text`,
      );
    }
  }, [hasText, hasInvalidHref, href]);

  if (!hasText) {
    return null;
  }

  const content = (
    <>
      <span
        aria-hidden="true"
        className="flex size-6 shrink-0 rounded-full bg-gi-ash"
      >
        <span
          className={`${isLink ? LINK_ICON_MASK_CLASS_NAME : PLAIN_ICON_MASK_CLASS_NAME} size-6 text-gi-primary mask-contain`}
          style={getIconMaskStyle(linkIcon)}
        />
      </span>
      <span className="min-w-0 pt-1 wrap-break-word">{text}</span>
    </>
  );

  if (!isLink) {
    return <div className={ROOT_CLASS_NAME}>{content}</div>;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${ROOT_CLASS_NAME} no-underline hover:underline ${FOCUS_CLASS_NAME}`}
    >
      {content}{" "}
      <span className="sr-only">
        <Trans>otwiera się w nowej karcie</Trans>
      </span>
    </a>
  );
};
