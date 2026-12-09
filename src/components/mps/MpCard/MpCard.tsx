import { useLingui } from "@lingui/react/macro";
import { Link } from "react-router";
import { Fact } from "@/components/shared/Fact/Fact";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";
import type { MpCardProps } from "./MpCard.types";
import { MpCardHeader } from "./MpCardHeader/MpCardHeader";
import { getScalePosition } from "./utils/getScalePosition";

export const MpCard = ({
  id,
  firstName,
  lastName,
  clubName,
  photoUrl,
  participationPercent,
  interpellations,
}: MpCardProps) => {
  const { t } = useLingui();
  const accessibleName = `${firstName} ${lastName}, ${clubName ?? t`Brak klubu`}`;
  const { count, median, q1, q3, scaleMax } = interpellations;

  return (
    <Link
      to={`${PATHS.mps}/${id}`}
      aria-label={accessibleName}
      className={`flex h-full flex-col gap-4 rounded-3xl border border-gi-light-gray-dark bg-gi-ash p-4 no-underline ${FOCUS_CLASS_NAME}`}
    >
      <MpCardHeader
        firstName={firstName}
        lastName={lastName}
        clubName={clubName}
        photoUrl={photoUrl}
      />
      <div className="flex flex-col gap-4">
        <Fact
          kind="fill"
          label={t`Głosowania`}
          percent={participationPercent}
        />
        <Fact
          kind="position"
          label={t`Interpelacje`}
          value={count}
          position={
            count === null ? null : getScalePosition(count, scaleMax)
          }
          medianPosition={getScalePosition(median, scaleMax)}
          typicalRange={{
            from: getScalePosition(q1, scaleMax),
            to: getScalePosition(q3, scaleMax),
          }}
        />
      </div>
    </Link>
  );
};
