import { Children, type ReactNode } from "react";
import type { EducationTermCalloutProps } from "./EducationTermCallout.types";

const LINK_CLASS_NAME =
  "[&_a]:font-medium [&_a]:text-white [&_a]:underline [&_a]:underline-offset-2 [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-solid [&_a:focus-visible]:outline-white";

const hasContent = (children: ReactNode) =>
  Children.toArray(children).some(
    (child) => typeof child !== "string" || child.trim() !== "",
  );

export const EducationTermCallout = ({
  title,
  children,
  headingLevel = 3,
}: EducationTermCalloutProps) => {
  if (!title || title.trim() === "" || !hasContent(children)) {
    if (import.meta.env.DEV) {
      console.warn("EducationTermCallout: title or children are missing");
    }
    return null;
  }

  const Heading = `h${headingLevel}` as const;

  return (
    <div className="flex w-full flex-col gap-3 rounded-3xl bg-gi-primary p-4 md:p-6">
      <Heading className="m-0 font-(family-name:--font-heading) text-lg leading-6 font-bold wrap-break-word text-white md:text-xl md:leading-7.5">
        {title}
      </Heading>
      <div
        className={`text-base leading-6 wrap-break-word text-gi-dark-ash ${LINK_CLASS_NAME}`}
      >
        {children}
      </div>
    </div>
  );
};
