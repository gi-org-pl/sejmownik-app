import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";
import { Link } from "react-router";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";
import type { MpCardProps } from "./MpCard.types";
import { MpCardFacts } from "./MpCardFacts/MpCardFacts";
import type { MpCardFact } from "./MpCardFacts/MpCardFacts.types";
import { MpCardHeader } from "./MpCardHeader/MpCardHeader";
import { MpCardSkeleton } from "./MpCardSkeleton/MpCardSkeleton";

export const MpCard = (props: MpCardProps) => {
  const { i18n, t } = useLingui();

  if (props.loading) {
    return <MpCardSkeleton variant={props.variant ?? "full"} />;
  }

  const {
    id,
    firstName,
    lastName,
    clubName,
    clubLogoSrc,
    variant = "full",
    participationPercent,
    interpellationsCount,
    showAvatar = true,
  } = props;

  const fullName = `${firstName} ${lastName}`;
  const facts: MpCardFact[] =
    variant === "full"
      ? [
          {
            id: "participation",
            value:
              participationPercent === null
                ? null
                : i18n.number(participationPercent / 100, {
                    style: "percent",
                    maximumFractionDigits: 0,
                  }),
            label: t`frekwencja`,
          },
          {
            id: "interpellations",
            value:
              interpellationsCount === null
                ? null
                : i18n.number(interpellationsCount),
            label:
              interpellationsCount === null
                ? t`interpelacje`
                : plural(interpellationsCount, {
                    one: "interpelacja",
                    few: "interpelacje",
                    many: "interpelacji",
                    other: "interpelacji",
                  }),
          },
        ]
      : [];
  const missingValue = t`brak danych`;
  const accessibleName = [
    clubName,
    ...facts.map(({ value, label }) =>
      value === null ? t`${label}: brak danych` : t`${value} ${label}`,
    ),
  ].reduce<string>(
    (name, part) => (part === null ? name : t`${name}, ${part}`),
    fullName,
  );

  return (
    <Link
      to={`${PATHS.mps}/${id}`}
      aria-label={accessibleName}
      className={`flex h-full flex-col gap-3 rounded-2xl bg-gi-ash p-4 no-underline transition-colors hover:bg-gi-dark-ash ${FOCUS_CLASS_NAME}`}
    >
      <MpCardHeader
        fullName={fullName}
        clubName={clubName}
        clubLogoSrc={clubLogoSrc}
        showAvatar={showAvatar}
      />
      {facts.length > 0 ? (
        <MpCardFacts facts={facts} missingValue={missingValue} />
      ) : null}
    </Link>
  );
};
