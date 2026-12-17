import { Trans, useLingui } from "@lingui/react/macro";
import { PartyLogo } from "@/components/shared/PartyLogo/PartyLogo";
import { VOTE_ICON_BY_VOTE } from "@/components/shared/VoteIcon/VoteIcon.constants";
import { VOTES } from "@/constants/votes";
import { toValidCount } from "@/utils/number/toValidCount";
import {
  LEGEND_TILE_CLASS_NAME,
  SEAT_CLASS_NAME,
  SEAT_GRID_VOTES_TEST_IDS,
} from "./SeatGridVotes.constants";
import type { SeatGridVotesProps } from "./SeatGridVotes.types";

export const SeatGridVotes = ({ title, clubs }: SeatGridVotesProps) => {
  const { t } = useLingui();
  const voteLabels = {
    yes: t`Za`,
    no: t`Przeciw`,
    abstain: t`Wstrzymał się`,
    absent: t`Nie głosował`,
  };

  const rows = clubs
    .map((club) => ({
      ...club,
      counts: {
        yes: toValidCount(club.votes.yes),
        no: toValidCount(club.votes.no),
        abstain: toValidCount(club.votes.abstain),
        absent: toValidCount(club.votes.absent),
      },
    }))
    .filter(
      ({ name, counts }) =>
        name.trim() !== "" && VOTES.some((vote) => counts[vote] > 0),
    );

  return (
    <section className="flex flex-col gap-4 rounded-3xl border border-gi-dark-ash bg-white p-6">
      <h2 className="m-0 font-(family-name:--font-heading) text-xl leading-7 font-bold text-gi-primary">
        {title?.trim() ? title : <Trans>Rozkład głosów na sali</Trans>}
      </h2>
      {rows.length === 0 ? (
        <p className="m-0 text-sm leading-5 text-gi-dark-gray">
          <Trans>brak danych</Trans>
        </p>
      ) : (
        <>
          <ul
            data-testid={SEAT_GRID_VOTES_TEST_IDS.clubs}
            className="m-0 flex list-none flex-col gap-5 p-0 md:gap-3"
          >
            {rows.map(({ id, name, logoSrc, counts }) => {
              const { yes, no, abstain, absent } = counts;
              const label = t`${name}: ${yes} za, ${no} przeciw, ${abstain} wstrzymał się, ${absent} nie głosował`;

              return (
                <li
                  key={id}
                  className="flex flex-col gap-2 md:flex-row md:items-start md:gap-4"
                >
                  <span className="flex min-w-0 md:w-58 md:shrink-0">
                    <PartyLogo name={name} logoSrc={logoSrc} showName />
                  </span>
                  <span
                    role="img"
                    aria-label={label}
                    className="flex min-w-0 flex-1 flex-wrap gap-1 md:pt-2.5"
                  >
                    {VOTES.flatMap((vote) =>
                      Array.from({ length: counts[vote] }, (_, index) => (
                        <span
                          key={`${vote}-${index}`}
                          data-testid={SEAT_GRID_VOTES_TEST_IDS.seat}
                          data-vote={vote}
                          className={`${SEAT_CLASS_NAME} ${VOTE_ICON_BY_VOTE[vote].circleClassName}`}
                        />
                      )),
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
          <ul
            data-testid={SEAT_GRID_VOTES_TEST_IDS.legend}
            className="m-0 mt-4 flex list-none flex-wrap justify-center gap-x-6 gap-y-2 p-0"
          >
            {VOTES.map((vote) => (
              <li key={vote} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`${LEGEND_TILE_CLASS_NAME} ${VOTE_ICON_BY_VOTE[vote].circleClassName}`}
                />
                <span className="text-sm leading-5 text-gi-dark-gray">
                  {voteLabels[vote]}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
};
