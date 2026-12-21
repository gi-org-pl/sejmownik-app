import { useEffect } from "react";
import { Link } from "react-router";
import { isBlank } from "@/utils/text/isBlank";
import { PillTab } from "../PillTab/PillTab";
import {
  LIST_ROW_CONTENT_GAP_CLASS_NAMES,
  LIST_ROW_LINK_CLASS_NAME,
  LIST_ROW_LINK_ROW_CLASS_NAME,
  LIST_ROW_TITLE_CLASS_NAMES,
} from "./ListRow.constants";
import type { ListRowProps } from "./ListRow.types";

const hasNode = (node: unknown) =>
  node !== undefined && node !== null && node !== false;

export const ListRow = (props: ListRowProps) => {
  const {
    title,
    href,
    date,
    tags,
    tagsStart,
    end,
    as: Element = "li",
    size = "large",
  } = props;
  const description = size === "large" ? props.description : undefined;
  const visibleTags = (tags ?? [])
    .filter((tag) => !isBlank(tag))
    .map((text, position) => ({ key: `${position}-${text}`, text }));
  const hasTitle = !isBlank(title);
  const visibleDate = date && !isBlank(date.day) ? date : undefined;
  const hasDescription = !isBlank(description);
  const hasTags = visibleTags.length > 0;
  const hasTagsStart = hasNode(tagsStart);
  const hasEnd = hasNode(end);
  const linkTarget = isBlank(href) ? undefined : href;

  useEffect(() => {
    if (import.meta.env.DEV && !hasTitle) {
      console.warn("ListRow: empty title, nothing is rendered.");
    }
  }, [hasTitle]);

  if (!hasTitle) {
    return null;
  }

  return (
    <Element
      className={`group relative flex w-full list-none flex-col gap-3 border-b border-gi-dark-ash py-4 last:border-b-0 md:flex-row md:items-center md:gap-8 ${linkTarget ? LIST_ROW_LINK_ROW_CLASS_NAME : ""}`}
    >
      {visibleDate ? (
        <p className="m-0 flex items-baseline gap-2 md:w-30 md:shrink-0 md:flex-col md:items-start md:gap-1">
          <span className="font-(family-name:--font-heading) text-xl leading-7 font-bold text-gi-primary md:text-[1.75rem] md:leading-9">
            {visibleDate.day}
          </span>
          <span className="text-sm leading-5 text-gi-dark-gray">
            {visibleDate.caption}
          </span>
        </p>
      ) : null}

      <div
        className={`flex w-full min-w-0 flex-col md:flex-1 ${LIST_ROW_CONTENT_GAP_CLASS_NAMES[size]}`}
      >
        <p
          className={`m-0 line-clamp-3 wrap-anywhere md:line-clamp-2 ${LIST_ROW_TITLE_CLASS_NAMES[size]}`}
        >
          {linkTarget ? (
            <Link to={linkTarget} className={LIST_ROW_LINK_CLASS_NAME}>
              {title}
            </Link>
          ) : (
            title
          )}
        </p>

        {hasDescription ? (
          <p className="m-0 line-clamp-3 text-sm leading-5 wrap-anywhere text-gi-dark-gray md:line-clamp-2">
            {description}
          </p>
        ) : null}

        {hasTags || hasTagsStart ? (
          <div className="flex flex-wrap items-center gap-2">
            {hasTagsStart ? (
              <div className="relative flex max-w-full">{tagsStart}</div>
            ) : null}
            {hasTags ? (
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {visibleTags.map(({ key, text }) => (
                  <li key={key} className="flex max-w-full">
                    <PillTab label={text} />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>

      {hasEnd ? (
        <div className="flex w-full max-w-full empty:hidden md:w-auto md:shrink-0">
          {end}
        </div>
      ) : null}
    </Element>
  );
};
