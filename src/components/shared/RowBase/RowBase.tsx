import { useEffect } from "react";
import { RowTag } from "../RowTag/RowTag";
import type { RowBaseProps } from "./RowBase.types";

const isBlank = (text: string | undefined) => !text?.trim();

export const RowBase = ({
  title,
  value,
  end,
  as: Element = "li",
  tags,
  caption,
}: RowBaseProps) => {
  const visibleTags = (tags ?? [])
    .filter((tag) => !isBlank(tag))
    .map((text, position) => ({ key: `${position}-${text}`, text }));
  const hasTags = visibleTags.length > 0;
  const hasTitle = !isBlank(title);
  const hasValue = !isBlank(value);
  const hasCaption = !hasTags && !isBlank(caption);
  const hasEnd = end !== undefined && end !== null && end !== false;
  const isValueEmpty = value !== undefined && !hasValue;
  const isCaptionEmpty = caption !== undefined && isBlank(caption);
  const isCaptionIgnored = hasTags && !isBlank(caption);

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }
    if (!hasTitle) {
      console.warn("RowBase: empty title, nothing is rendered.");
      return;
    }
    if (isValueEmpty) {
      console.warn("RowBase: empty value, no value is rendered.");
    }
    if (isCaptionEmpty) {
      console.warn("RowBase: empty caption, no caption is rendered.");
    }
    if (isCaptionIgnored) {
      console.warn(
        "RowBase: both tags and caption given, the caption is ignored.",
      );
    }
  }, [hasTitle, isValueEmpty, isCaptionEmpty, isCaptionIgnored]);

  if (!hasTitle) {
    return null;
  }

  return (
    <Element className="flex w-full list-none flex-col items-start gap-4 py-3 md:flex-row md:items-center md:justify-between md:gap-6">
      <div className="flex w-full min-w-0 flex-col gap-1.5 md:w-auto md:max-w-3/5 md:flex-1">
        <p className="m-0 line-clamp-2 text-base leading-5 font-bold wrap-anywhere text-gi-primary">
          {title}
        </p>

        {hasTags ? (
          <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
            {visibleTags.map(({ key, text }) => (
              <li key={key} className="flex max-w-full">
                <RowTag>{text}</RowTag>
              </li>
            ))}
          </ul>
        ) : null}

        {hasCaption ? (
          <p className="m-0 line-clamp-2 text-sm leading-4 font-normal wrap-anywhere text-gi-dark-gray">
            {caption}
          </p>
        ) : null}
      </div>

      {hasValue || hasEnd ? (
        <div className="flex max-w-full flex-col items-start gap-4 has-[>:only-child:empty]:hidden md:max-w-3/5 md:shrink-0 md:flex-row md:items-center md:justify-end md:gap-6">
          {hasValue ? (
            <p className="m-0 line-clamp-2 max-w-full min-w-0 text-base leading-5 font-bold wrap-anywhere text-gi-primary md:text-right">
              {value}
            </p>
          ) : null}

          {hasEnd ? (
            <div className="flex max-w-full empty:hidden">{end}</div>
          ) : null}
        </div>
      ) : null}
    </Element>
  );
};
