import { Trans } from "@lingui/react/macro";
import documentIcon from "@/assets/icons/document.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { BILL_DOCUMENT_ROW_TEST_IDS } from "./BillDocumentRow.constants";
import type { BillDocumentRowProps } from "./BillDocumentRow.types";

export const BillDocumentRow = ({
  printNumber,
  description,
  date,
  href,
  as: Element = "li",
}: BillDocumentRowProps) => {
  const descriptionText = description?.trim();
  const dateText = date?.trim();

  return (
    <Element className="list-none">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group flex items-start gap-3 rounded-lg py-4 no-underline md:items-center ${FOCUS_CLASS_NAME}`}
      >
        <span
          aria-hidden="true"
          data-testid={BILL_DOCUMENT_ROW_TEST_IDS.icon}
          className="flex size-6 shrink-0 rounded-full bg-gi-ash text-gi-light-primary"
        >
          <span
            className={`${LINK_ICON_MASK_CLASS_NAME} size-6 mask-contain`}
            style={getIconMaskStyle(documentIcon)}
          />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-center md:gap-3">
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="text-base leading-5 font-bold text-gi-primary group-hover:underline">
              <Trans>Druk nr {printNumber}</Trans>
            </span>
            {descriptionText ? (
              <span className="text-sm leading-5 wrap-break-word text-gi-dark-gray">
                {descriptionText}
              </span>
            ) : null}
          </span>
          {dateText ? (
            <time className="shrink-0 text-sm leading-5 whitespace-nowrap text-gi-dark-gray">
              {dateText}
            </time>
          ) : null}
        </span>
        <span className="sr-only">
          <Trans>(otwiera się w nowej karcie na sejm.gov.pl)</Trans>
        </span>
      </a>
    </Element>
  );
};
