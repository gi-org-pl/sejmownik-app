import { Trans } from "@lingui/react/macro";
import { useEffect } from "react";
import linkIcon from "@/assets/icons/link.svg";
import { CircleIcon } from "@/components/shared/CircleIcon/CircleIcon";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { SourceLinkProps } from "./SourceLink.types";

const ROOT_CLASS_NAME =
  "flex w-fit max-w-full items-start gap-2 text-sm leading-4 font-normal text-gi-dark-gray";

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
      <CircleIcon iconUrl={linkIcon} forcedColor={isLink ? "link" : "text"} />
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
