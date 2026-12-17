import { Trans } from "@lingui/react/macro";
import {
  getBarPositions,
  getMedianRelation,
} from "@/utils/scale/getBarPositions";
import { PositionBar } from "../../PositionBar/PositionBar";
import { StatTooltip } from "../StatTooltip/StatTooltip";
import type { StatScaleProps } from "./StatScale.types";

const RELATION_LABELS = {
  above: <Trans>powyżej mediany</Trans>,
  below: <Trans>poniżej mediany</Trans>,
  at: <Trans>na poziomie mediany</Trans>,
};

export const StatScale = ({
  position,
  medianPosition,
  typicalRange,
  tooltip,
}: StatScaleProps) => {
  const bars = getBarPositions({ position, medianPosition, typicalRange });

  return (
    <>
      <StatTooltip
        text={bars.position === null ? undefined : tooltip}
        className="block w-full"
      >
        <PositionBar
          position={bars.position}
          medianPosition={bars.medianPosition}
          typicalRange={bars.typicalRange}
          size="big"
        />
      </StatTooltip>
      {bars.position === null ? null : (
        <span className="sr-only">
          {
            RELATION_LABELS[
              getMedianRelation(bars.position, bars.medianPosition)
            ]
          }
        </span>
      )}
    </>
  );
};
