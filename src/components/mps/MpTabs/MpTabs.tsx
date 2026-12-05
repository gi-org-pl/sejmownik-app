import { useLingui } from "@lingui/react/macro";
import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { twMerge } from "tailwind-merge";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { MpTabsProps } from "./MpTabs.types";

export const MpTabs = ({ tabs, activeId }: MpTabsProps) => {
  const { t } = useLingui();
  const listRef = useRef<HTMLUListElement>(null);
  const activeLinkRef = useRef<HTMLAnchorElement>(null);
  const validTabs = tabs.filter(
    (tab) => tab.label.trim() !== "" && tab.href.trim() !== "",
  );
  const hasTabs = validTabs.length > 0;
  const hasInvalidTabs = validTabs.length !== tabs.length;
  const hasActiveTab = validTabs.some((tab) => tab.id === activeId);

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }
    if (tabs.length === 0) {
      console.warn("MpTabs: empty tabs, nothing is rendered.");
      return;
    }
    if (hasInvalidTabs) {
      console.warn("MpTabs: tabs with an empty label or href are skipped.");
    }
    if (!hasActiveTab) {
      console.warn(`MpTabs: no tab matches activeId "${activeId}".`);
    }
  }, [tabs.length, hasInvalidTabs, hasActiveTab, activeId]);

  useEffect(() => {
    const list = listRef.current;
    const link = activeLinkRef.current;
    if (!hasActiveTab || !list || !link) {
      return;
    }

    const listRect = list.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();

    if (linkRect.left < listRect.left) {
      list.scrollLeft -= listRect.left - linkRect.left;
    } else if (linkRect.right > listRect.right) {
      list.scrollLeft += linkRect.right - listRect.right;
    }
  }, [hasActiveTab]);

  if (!hasTabs) {
    return null;
  }

  return (
    <nav aria-label={t`Zakładki profilu posła`} className="w-full min-w-0">
      <ul
        ref={listRef}
        className="flex gap-2 overflow-x-auto border-b-2 border-gi-ash"
      >
        {validTabs.map((tab) => {
          const isActive = tab.id === activeId;

          return (
            <li key={tab.id} className="shrink-0">
              <Link
                ref={isActive ? activeLinkRef : undefined}
                to={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={twMerge(
                  "relative block whitespace-nowrap px-4 py-3 text-base leading-[19px] font-bold text-gi-dark-gray no-underline hover:text-gi-light-primary",
                  FOCUS_CLASS_NAME,
                  "focus-visible:-outline-offset-2",
                  isActive && "text-gi-light-primary",
                )}
              >
                {tab.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    data-testid="mp-tabs-indicator"
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-gi-light-primary"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
