import { useLingui } from "@lingui/react/macro";
import { useEffect } from "react";
import voteAbstainIcon from "@/assets/vectors/vote-abstain.svg";
import voteCheckIcon from "@/assets/vectors/vote-check.svg";
import voteCrossIcon from "@/assets/vectors/vote-cross.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { formatGroupedNumber } from "@/utils/number/formatGroupedNumber";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { isValidCount, toValidCount } from "../VoteAxis/utils/getAxisShares";
import { getSegmentShares } from "./utils/getSegmentShares";
import type {
  VoteSplitBarProps,
  VoteSplitBarResult,
  VoteSplitBarShares,
} from "./VoteSplitBar.types";

export const VOTE_SPLIT_BAR_TEST_IDS = {
  track: "vote-split-bar-track",
  segments: "vote-split-bar-segments",
  for: "vote-split-bar-for",
  against: "vote-split-bar-against",
  abstain: "vote-split-bar-abstain",
  absent: "vote-split-bar-absent",
  marker: "vote-split-bar-marker",
} as const;

const SEGMENTS: { key: keyof VoteSplitBarShares; className: string }[] = [
  { key: "for", className: "bg-emerald-700" },
  { key: "against", className: "bg-red-700" },
  { key: "abstain", className: "bg-gi-dark-ash" },
];

const MARKERS: Record<
  Exclude<VoteSplitBarResult, "none">,
  { icon: string; maskSize: string; className: string }
> = {
  for: {
    icon: voteCheckIcon,
    maskSize: "16px 16px",
    className: "bg-gi-green text-white",
  },
  against: {
    icon: voteCrossIcon,
    maskSize: "16px 16px",
    className: "bg-gi-red text-white",
  },
  abstain: {
    icon: voteAbstainIcon,
    maskSize: "12px 6px",
    className: "bg-gi-ash text-gi-dark-gray",
  },
};

const isKnownResult = (result: VoteSplitBarResult): boolean =>
  result === "none" || Object.hasOwn(MARKERS, result);

export const VoteSplitBar = ({
  forCount,
  againstCount,
  abstainCount,
  absentCount,
  result,
  fill = "partial",
  "aria-label": ariaLabel,
}: VoteSplitBarProps) => {
  const { t } = useLingui();

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }

    const counts = { forCount, againstCount, abstainCount, absentCount };
    const invalid = Object.entries(counts).filter(
      ([, count]) => !isValidCount(count),
    );

    if (invalid.length > 0) {
      console.warn(
        `VoteSplitBar: invalid count treated as 0 (${invalid.map(([name, count]) => `${name}: ${String(count)}`).join(", ")})`,
      );
    }
  }, [forCount, againstCount, abstainCount, absentCount]);

  useEffect(() => {
    if (import.meta.env.DEV && !isKnownResult(result)) {
      console.warn(
        `VoteSplitBar: unknown result rendered as none (${String(result)})`,
      );
    }
  }, [result]);

  const forText = formatGroupedNumber(toValidCount(forCount));
  const againstText = formatGroupedNumber(toValidCount(againstCount));
  const abstainText = formatGroupedNumber(toValidCount(abstainCount));
  const absentText = formatGroupedNumber(toValidCount(absentCount));
  const summary = t`Za: ${forText}, Przeciw: ${againstText}, Wstrzymało się: ${abstainText}, Nie głosowało: ${absentText}`;
  const label = ariaLabel ? `${ariaLabel}. ${summary}` : summary;

  const marker =
    result !== "none" && isKnownResult(result) ? MARKERS[result] : null;
  const shares = getSegmentShares(
    { forCount, againstCount, abstainCount, absentCount },
    fill,
  );
  const absentShare =
    fill === "partial" && toValidCount(absentCount) > 0
      ? 1 - shares.for - shares.against - shares.abstain
      : 0;
  const isAgainstLeading = toValidCount(againstCount) > toValidCount(forCount);
  const [forSegment, againstSegment, abstainSegment] = SEGMENTS;
  const orderedSegments = isAgainstLeading
    ? [againstSegment, forSegment, abstainSegment]
    : SEGMENTS;
  const visibleSegments = orderedSegments.filter(({ key }) => shares[key] > 0);

  return (
    <div role="img" aria-label={label} className="relative h-8 w-full">
      <div
        aria-hidden="true"
        data-testid={VOTE_SPLIT_BAR_TEST_IDS.track}
        className="absolute inset-x-0 inset-y-1 rounded-full border border-gi-gray bg-white"
      />
      <div
        aria-hidden="true"
        data-testid={VOTE_SPLIT_BAR_TEST_IDS.segments}
        className={`absolute top-1.25 right-px flex h-5.5 overflow-hidden rounded-full ${marker ? "left-4" : "left-px"}`}
      >
        {visibleSegments.map(({ key, className }, index) => (
          <div
            key={key}
            data-testid={VOTE_SPLIT_BAR_TEST_IDS[key]}
            className={[
              "h-full",
              className,
              marker && index === 0 ? "min-w-5" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            style={{ width: `${shares[key] * 100}%` }}
          />
        ))}
        {absentShare > 0 && (
          <div
            data-testid={VOTE_SPLIT_BAR_TEST_IDS.absent}
            className="h-full shrink-0"
            style={{ width: `${absentShare * 100}%` }}
          />
        )}
      </div>
      {marker && (
        <span
          aria-hidden="true"
          data-testid={VOTE_SPLIT_BAR_TEST_IDS.marker}
          className={`absolute top-0 left-0 size-8 rounded-full ${marker.className}`}
        >
          <span
            className={`${ICON_MASK_CLASS_NAME} absolute inset-0`}
            style={{
              ...getIconMaskStyle(marker.icon),
              maskSize: marker.maskSize,
              WebkitMaskSize: marker.maskSize,
            }}
          />
        </span>
      )}
    </div>
  );
};
