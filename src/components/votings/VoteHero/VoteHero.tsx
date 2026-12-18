import { useLingui } from "@lingui/react/macro";
import { useEffect } from "react";
import { PillTab } from "@/components/shared/PillTab/PillTab";
import { VoteIcon } from "@/components/shared/VoteIcon/VoteIcon";
import { parseVotingDateTime } from "./utils/parseVotingDateTime";
import {
  VOTE_HERO_DATE_OPTIONS,
  VOTE_HERO_TEST_IDS,
  VOTE_HERO_TIME_OPTIONS,
  VOTE_HERO_VOTE_BY_RESULT,
} from "./VoteHero.constants";
import type { VoteHeroProps } from "./VoteHero.types";

const isPositiveInteger = (value: number) =>
  Number.isInteger(value) && value > 0;

export const VoteHero = ({
  result,
  title,
  sittingNumber,
  votingNumber,
  date,
}: VoteHeroProps) => {
  const { t, i18n } = useLingui();
  const titleText = title.trim();
  const hasSitting = isPositiveInteger(sittingNumber);
  const hasVotingNumber = isPositiveInteger(votingNumber);
  const dateTime = parseVotingDateTime(date);
  const hasDate = dateTime !== null;

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return;
    }
    if (!hasSitting) {
      console.warn("VoteHero: invalid sittingNumber, the tag is omitted.");
    }
    if (!hasVotingNumber) {
      console.warn("VoteHero: invalid votingNumber, the tag is omitted.");
    }
    if (!hasDate) {
      console.warn("VoteHero: invalid date, the tag is omitted.");
    }
  }, [hasSitting, hasVotingNumber, hasDate]);

  const heading =
    result === "passed" ? t`Sejm przyjął ustawę` : t`Sejm odrzucił ustawę`;

  const tags: { key: string; label: string }[] = [];
  if (hasSitting) {
    tags.push({
      key: "sitting",
      label: t`${sittingNumber}. posiedzenie Sejmu`,
    });
  }
  if (hasVotingNumber) {
    tags.push({ key: "voting", label: t`Głosowanie nr ${votingNumber}` });
  }
  if (dateTime) {
    const { instant, timeZone } = dateTime;
    const day = i18n.date(instant, { ...VOTE_HERO_DATE_OPTIONS, timeZone });
    const time = i18n.date(instant, { ...VOTE_HERO_TIME_OPTIONS, timeZone });
    tags.push({ key: "date", label: t`${day}, ${time}` });
  }

  return (
    <header className="flex w-full min-w-0 flex-col gap-6 rounded-3xl bg-gi-ash p-6 md:rounded-4xl md:p-8">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <VoteIcon vote={VOTE_HERO_VOTE_BY_RESULT[result]} size={32} />
          <h1 className="m-0 min-w-0 font-(family-name:--font-heading) text-[1.75rem] leading-9 font-bold wrap-break-word text-gi-primary md:text-[2rem] md:leading-10">
            {heading}
          </h1>
        </div>
        {titleText ? (
          <p className="m-0 max-w-220 text-base leading-5 wrap-break-word text-gi-dark-gray">
            {titleText}
          </p>
        ) : null}
      </div>
      {tags.length > 0 ? (
        <ul
          data-testid={VOTE_HERO_TEST_IDS.meta}
          className="m-0 flex list-none flex-wrap gap-2 p-0"
        >
          {tags.map(({ key, label }) => (
            <li key={key} className="flex max-w-full">
              <PillTab label={label} variant="white" />
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
};
