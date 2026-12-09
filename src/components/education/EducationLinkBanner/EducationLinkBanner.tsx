import { useEffect, useId } from "react";
import { Link } from "react-router";
import { ArrowButton } from "@/components/shared/ArrowButton/ArrowButton";
import { EXTERNAL_HREF_PATTERN } from "@/components/shared/ArrowButton/ArrowButton.constants";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { EducationLinkBannerProps } from "./EducationLinkBanner.types";

export const EducationLinkBanner = ({
  title,
  description,
  href,
}: EducationLinkBannerProps) => {
  const titleId = useId();
  const descriptionId = useId();
  const isComplete = [title, description, href].every((value) =>
    Boolean(value?.trim()),
  );

  useEffect(() => {
    if (import.meta.env.DEV && !isComplete) {
      console.warn(
        "EducationLinkBanner: missing title, description or href, nothing is rendered.",
      );
    }
  }, [isComplete]);

  if (!isComplete) {
    return null;
  }

  const linkProps = {
    "aria-labelledby": titleId,
    "aria-describedby": descriptionId,
    className: `flex w-full items-center gap-3 rounded-3xl bg-gi-primary p-6 no-underline ${FOCUS_CLASS_NAME}`,
  };

  const content = (
    <>
      <span className="flex min-w-0 flex-1 flex-col gap-3 wrap-break-word">
        <span
          id={titleId}
          className="font-(family-name:--font-heading) text-xl leading-7.5 font-bold text-white"
        >
          {title}
        </span>
        <span
          id={descriptionId}
          className="text-base leading-4.75 text-gi-dark-ash"
        >
          {description}
        </span>
      </span>
      <ArrowButton tone="dark" />
    </>
  );

  if (EXTERNAL_HREF_PATTERN.test(href)) {
    return (
      <a href={href} {...linkProps}>
        {content}
      </a>
    );
  }

  return (
    <Link to={href} {...linkProps}>
      {content}
    </Link>
  );
};
