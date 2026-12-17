import { useLingui } from "@lingui/react/macro";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import checkIcon from "@/assets/vectors/check.svg";
import crossIcon from "@/assets/vectors/cross.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { formatGroupedNumber } from "@/utils/number/formatGroupedNumber";
import { isValidCount, toValidCount } from "@/utils/number/toValidCount";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { getAxisShares } from "./utils/getAxisShares";
import type { VoteAxisProps } from "./VoteAxis.types";

const PILL_GAP_PX = 18;

export const VOTE_AXIS_TEST_IDS = {
  forPill: "vote-axis-for-pill",
  againstPill: "vote-axis-against-pill",
  forNumber: "vote-axis-for-number",
  againstNumber: "vote-axis-against-number",
  forMarker: "vote-axis-for-marker",
  againstMarker: "vote-axis-against-marker",
  track: "vote-axis-track",
} as const;

const NUMBER_CLASS = "text-xs leading-3.5 font-bold whitespace-nowrap";

const markerIconStyle = (iconUrl: string): CSSProperties => ({
  ...getIconMaskStyle(iconUrl),
  maskSize: "16px 16px",
  WebkitMaskSize: "16px 16px",
});

export const VoteAxis = ({
  forCount,
  againstCount,
  gap = true,
  "aria-label": ariaLabel,
}: VoteAxisProps) => {
  const { t } = useLingui();

  useEffect(() => {
    if (
      import.meta.env.DEV &&
      (!isValidCount(forCount) || !isValidCount(againstCount))
    ) {
      console.warn(
        `VoteAxis: invalid count treated as 0 (forCount: ${String(forCount)}, againstCount: ${String(againstCount)})`,
      );
    }
  }, [forCount, againstCount]);

  const forVotes = toValidCount(forCount);
  const againstVotes = toValidCount(againstCount);
  const { forShare, againstShare } = getAxisShares(forCount, againstCount);
  const forText = formatGroupedNumber(forVotes);
  const againstText = formatGroupedNumber(againstVotes);
  const summary = t`Za: ${forText}, Przeciw: ${againstText}`;
  const label = ariaLabel ? `${ariaLabel}. ${summary}` : summary;

  const hasForPill = forShare > 0;
  const hasAgainstPill = againstShare > 0;
  const hasGap = gap && hasForPill && hasAgainstPill;
  const pillWidth = (share: number) =>
    hasGap ? `calc((100% - ${PILL_GAP_PX}px) * ${share})` : `${share * 100}%`;
  const pillMinWidth = (text: string) => `calc(${text.length}ch + 3rem)`;

  const forRounding =
    hasGap || !hasAgainstPill ? "rounded-full" : "rounded-l-full";
  const againstRounding =
    hasGap || !hasForPill ? "rounded-full" : "rounded-r-full";

  return (
    <div role="img" aria-label={label} className="relative h-8 w-full">
      <div
        aria-hidden="true"
        data-testid={VOTE_AXIS_TEST_IDS.track}
        className="absolute inset-x-0 inset-y-1 rounded-full border border-gi-gray bg-white"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-4 top-1.25 flex h-5.5"
        style={{ gap: hasGap ? `${PILL_GAP_PX}px` : undefined }}
      >
        {hasForPill && (
          <div
            data-testid={VOTE_AXIS_TEST_IDS.forPill}
            className={`flex items-center justify-start bg-gi-green text-xs pl-6 text-white ${forRounding}`}
            style={{
              width: pillWidth(forShare),
              minWidth: pillMinWidth(forText),
            }}
          >
            <span
              data-testid={VOTE_AXIS_TEST_IDS.forNumber}
              className={NUMBER_CLASS}
            >
              {forText}
            </span>
          </div>
        )}
        {hasAgainstPill && (
          <div
            data-testid={VOTE_AXIS_TEST_IDS.againstPill}
            className={`flex items-center justify-end bg-gi-red text-xs pr-6 text-white ${againstRounding}`}
            style={{
              width: pillWidth(againstShare),
              minWidth: pillMinWidth(againstText),
            }}
          >
            <span
              data-testid={VOTE_AXIS_TEST_IDS.againstNumber}
              className={NUMBER_CLASS}
            >
              {againstText}
            </span>
          </div>
        )}
      </div>
      {!hasForPill && (
        <span
          aria-hidden="true"
          data-testid={VOTE_AXIS_TEST_IDS.forNumber}
          className={`absolute top-1/2 left-10 -translate-y-1/2 ${hasAgainstPill ? "text-white" : "text-gi-dark-gray"} ${NUMBER_CLASS}`}
        >
          {forText}
        </span>
      )}
      {!hasAgainstPill && (
        <span
          aria-hidden="true"
          data-testid={VOTE_AXIS_TEST_IDS.againstNumber}
          className={`absolute top-1/2 right-10 -translate-y-1/2 ${hasForPill ? "text-white" : "text-gi-dark-gray"} ${NUMBER_CLASS}`}
        >
          {againstText}
        </span>
      )}
      <span
        aria-hidden="true"
        data-testid={VOTE_AXIS_TEST_IDS.forMarker}
        className="absolute top-0 left-0 size-8 rounded-full bg-gi-green-hover text-white"
      >
        <span
          className={`${ICON_MASK_CLASS_NAME} absolute inset-0`}
          style={markerIconStyle(checkIcon)}
        />
      </span>
      <span
        aria-hidden="true"
        data-testid={VOTE_AXIS_TEST_IDS.againstMarker}
        className="absolute top-0 right-0 size-8 rounded-full bg-gi-red-hover text-white"
      >
        <span
          className={`${ICON_MASK_CLASS_NAME} absolute inset-0`}
          style={markerIconStyle(crossIcon)}
        />
      </span>
    </div>
  );
};
