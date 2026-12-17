import { useLingui } from "@lingui/react/macro";
import { useEffect } from "react";
import { formatGroupedNumber } from "@/utils/number/formatGroupedNumber";
import { toValidCount } from "@/utils/number/toValidCount";
import { SplitBarLegend } from "../SplitBarLegend/SplitBarLegend";
import { TimelineMarker } from "../TimelineMarker/TimelineMarker";
import type { TimelineState } from "../TimelineMarker/TimelineMarker.types";
import { VoteSplitBar } from "../VoteSplitBar/VoteSplitBar";
import {
  TIMELINE_EVENT_LEGEND,
  TIMELINE_EVENT_TEST_IDS,
} from "./TimelineEvent.constants";
import type {
  TimelineEventProps,
  TimelineEventVoteKind,
} from "./TimelineEvent.types";
import { formatEventDate } from "./utils/formatEventDate";

const joinClassNames = (...classNames: (string | false)[]) =>
  classNames.filter(Boolean).join(" ");

export const TimelineEvent = ({
  date,
  isDeadline = false,
  title,
  description,
  state,
  votes,
  hasNext = true,
  as: Element = "li",
}: TimelineEventProps) => {
  const { t, i18n } = useLingui();

  const stateLabels: Record<TimelineState, string> = {
    done: t`Zakończone:`,
    current: t`Trwa:`,
    pending: t`Zaplanowane:`,
    rejected: t`Odrzucone:`,
    votedFor: t`Przegłosowane za:`,
  };

  const voteLabels: Record<TimelineEventVoteKind, string> = {
    for: t`za`,
    against: t`przeciw`,
    abstain: t`wstrzymało się`,
    absent: t`nie głosowało`,
  };

  const formattedDate =
    date === null ? null : formatEventDate(date, i18n.locale);
  const time =
    date !== null && formattedDate !== null
      ? {
          iso: date,
          label: isDeadline
            ? t({
                message: `do ${formattedDate}`,
                comment: "Deadline of a future bill event, e.g. do 7 lis 2026",
              })
            : formattedDate,
        }
      : null;
  const hasDate = time !== null;

  useEffect(() => {
    if (import.meta.env.DEV && date !== null && formattedDate === null) {
      console.warn(
        `TimelineEvent: invalid date "${date}", rendering an empty date cell`,
      );
    }
  }, [date, formattedDate]);

  return (
    <Element
      data-testid={TIMELINE_EVENT_TEST_IDS.root}
      aria-current={state === "current" ? "step" : undefined}
      className="grid list-none grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 gap-y-1 md:grid-cols-[7.5rem_1.5rem_minmax(0,1fr)] md:gap-x-4 md:gap-y-0"
    >
      <div
        data-testid={TIMELINE_EVENT_TEST_IDS.date}
        className={joinClassNames(
          "col-start-2 row-start-1 pt-0.5 text-sm leading-5 md:col-start-1 md:block",
          !hasDate && "hidden",
          state === "current" ? "text-gi-secondary" : "text-gi-dark-gray",
        )}
      >
        {time ? <time dateTime={time.iso}>{time.label}</time> : null}
      </div>
      <div className="relative col-start-1 row-span-2 row-start-1 flex justify-center md:col-start-2 md:row-span-1">
        {hasNext ? (
          <span
            aria-hidden="true"
            data-testid={TIMELINE_EVENT_TEST_IDS.line}
            className="absolute top-3 bottom-0 left-1/2 w-0.5 -translate-x-1/2 bg-gi-dark-ash"
          />
        ) : null}
        <TimelineMarker state={state} />
      </div>
      <div
        className={joinClassNames(
          "col-start-2 flex min-w-0 flex-col gap-1 pb-6 md:col-start-3 md:row-start-1 md:pt-0.5",
          hasDate ? "row-start-2" : "row-start-1 pt-0.5",
        )}
      >
        <p className="font-bold text-base text-gi-primary leading-5">
          <span className="sr-only">{stateLabels[state]} </span>
          {title}
        </p>
        {description ? (
          <p className="break-words text-gi-dark-gray text-sm leading-5">
            {description}
          </p>
        ) : null}
        {votes ? (
          <div
            data-testid={TIMELINE_EVENT_TEST_IDS.votes}
            className="flex w-full flex-col gap-2 pt-1 md:max-w-120"
          >
            <div
              aria-hidden="true"
              data-testid={TIMELINE_EVENT_TEST_IDS.votesBar}
            >
              <VoteSplitBar {...votes} result="none" />
            </div>
            <SplitBarLegend
              aria-label={t`Wynik głosowania`}
              items={TIMELINE_EVENT_LEGEND.map(({ id, countKey, tone }) => ({
                id,
                count: formatGroupedNumber(toValidCount(votes[countKey])),
                label: voteLabels[id],
                tone,
              }))}
            />
          </div>
        ) : null}
      </div>
    </Element>
  );
};
