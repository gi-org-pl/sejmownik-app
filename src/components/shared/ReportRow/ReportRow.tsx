import { Trans } from "@lingui/react/macro";
import linkIcon from "@/assets/icons/link.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import {
  REPORT_ROW_BAR_FILL_CLASS_NAME,
  REPORT_ROW_CHANGE_CLASS_NAME,
  REPORT_ROW_TEST_IDS,
} from "./ReportRow.constants";
import type { ReportRowChange, ReportRowProps } from "./ReportRow.types";

const clampShare = (share: number | null) =>
  share === null || Number.isNaN(share) ? 0 : Math.min(100, Math.max(0, share));

const ChangeText = ({ change }: { change: ReportRowChange }) =>
  change.type === "first" ? (
    <Trans>pierwsze w tej kadencji</Trans>
  ) : (
    change.label
  );

export const ReportRow = ({
  year,
  amount,
  share,
  change,
  isLatest,
  documentUrl,
}: ReportRowProps) => {
  const amountText = amount?.trim();
  const url = documentUrl?.trim();
  const fillWidth = amountText ? clampShare(share) : 0;
  const tone = isLatest ? "latest" : "earlier";

  return (
    <li className="flex list-none flex-wrap items-center gap-x-6 gap-y-2 py-4 md:flex-nowrap">
      <span className="order-1 w-16 shrink-0 text-xl leading-7 font-bold text-gi-primary">
        {year}
      </span>
      <span
        aria-hidden="true"
        data-testid={REPORT_ROW_TEST_IDS.bar}
        className="order-3 flex h-3 basis-full overflow-hidden rounded-full bg-gi-ash md:order-2 md:min-w-0 md:flex-1 md:basis-auto"
      >
        <span
          data-testid={REPORT_ROW_TEST_IDS.barFill}
          className={`h-full rounded-full ${REPORT_ROW_BAR_FILL_CLASS_NAME[tone]}`}
          style={{ width: `${fillWidth}%` }}
        />
      </span>
      {amountText ? (
        <span className="order-2 ml-auto text-lg leading-6 font-bold whitespace-nowrap text-gi-primary md:order-3 md:ml-0 md:w-40 md:shrink-0">
          {amountText}
        </span>
      ) : (
        <span className="order-2 ml-auto text-sm leading-6 text-gi-dark-gray md:order-3 md:ml-0 md:w-40 md:shrink-0">
          <Trans>brak danych</Trans>
        </span>
      )}
      <span
        data-testid={REPORT_ROW_TEST_IDS.change}
        className={`order-4 text-sm leading-5 md:w-45 md:shrink-0 ${change ? REPORT_ROW_CHANGE_CLASS_NAME[change.type] : ""}`}
      >
        {change ? <ChangeText change={change} /> : null}
      </span>
      <span className="order-5 ml-auto md:ml-0 md:w-40 md:shrink-0">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex w-fit items-center gap-2 text-sm leading-4 text-gi-dark-gray no-underline hover:underline ${FOCUS_CLASS_NAME}`}
          >
            <span
              aria-hidden="true"
              className="flex size-6 shrink-0 rounded-full bg-gi-ash"
            >
              <span
                className={`${LINK_ICON_MASK_CLASS_NAME} size-6 text-gi-primary mask-contain`}
                style={getIconMaskStyle(linkIcon)}
              />
            </span>
            <span aria-hidden="true" className="whitespace-nowrap">
              <Trans>Oświadczenie (PDF)</Trans>
            </span>
            <span className="sr-only">
              <Trans>
                Oświadczenie majątkowe za {year} (PDF), otwiera się w nowej
                karcie
              </Trans>
            </span>
          </a>
        ) : null}
      </span>
    </li>
  );
};
