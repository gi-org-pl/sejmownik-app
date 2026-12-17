import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";
import { useEffect } from "react";
import { PartyLogo } from "@/components/shared/PartyLogo/PartyLogo";
import { SplitBarLegend } from "@/components/shared/SplitBarLegend/SplitBarLegend";
import type { SplitBarLegendItem } from "@/components/shared/SplitBarLegend/SplitBarLegend.types";
import { VoteSplitBar } from "@/components/shared/VoteSplitBar/VoteSplitBar";
import { formatGroupedNumber } from "@/utils/number/formatGroupedNumber";
import { toValidCount } from "@/utils/number/toValidCount";
import type { ClubVoteListClub, ClubVoteListProps } from "./ClubVoteList.types";

const hasName = ({ name }: ClubVoteListClub): boolean => name.trim() !== "";

export const ClubVoteList = ({ clubs }: ClubVoteListProps) => {
  const { t } = useLingui();

  const rows = clubs.filter(hasName);
  const blankNameCount = clubs.length - rows.length;

  useEffect(() => {
    if (import.meta.env.DEV && blankNameCount > 0) {
      console.warn(
        `ClubVoteList: ${blankNameCount} club(s) with a blank name skipped`,
      );
    }
  }, [blankNameCount]);

  if (rows.length === 0) {
    return null;
  }

  return (
    <ul className="m-0 flex list-none flex-col gap-6 p-0">
      {rows.map(({ id, name, logoSrc, votes }) => {
        const yes = toValidCount(votes.yes);
        const no = toValidCount(votes.no);
        const abstain = toValidCount(votes.abstain);
        const absent = toValidCount(votes.absent);

        const legendItems: SplitBarLegendItem[] = [
          {
            id: "yes",
            count: formatGroupedNumber(yes),
            label: t`za`,
            tone: "positive",
          },
          {
            id: "no",
            count: formatGroupedNumber(no),
            label: t`przeciw`,
            tone: "negative",
          },
          {
            id: "abstain",
            count: formatGroupedNumber(abstain),
            label: plural(abstain, {
              one: "wstrzymał się",
              other: "wstrzymało się",
            }),
            tone: "caution",
          },
          {
            id: "absent",
            count: formatGroupedNumber(absent),
            label: plural(absent, {
              one: "nie głosował",
              other: "nie głosowało",
            }),
            tone: "neutral",
          },
        ];

        return (
          <li
            key={id}
            className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-8"
          >
            <span className="flex min-w-0 items-center md:min-h-8 md:w-80 md:shrink-0">
              <PartyLogo name={name} logoSrc={logoSrc} showName wrapName />
            </span>
            <span className="flex min-w-0 flex-col gap-2 md:max-w-120 md:flex-1">
              <VoteSplitBar
                forCount={yes}
                againstCount={no}
                abstainCount={abstain}
                absentCount={absent}
                result="none"
                fill="partial"
                aria-label={name.trim()}
              />
              <SplitBarLegend items={legendItems} variant="markers" />
            </span>
          </li>
        );
      })}
    </ul>
  );
};
