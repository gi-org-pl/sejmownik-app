import { plural, t } from "@lingui/core/macro";
import type { SplitBarLegendItem } from "@/components/shared/SplitBarLegend/SplitBarLegend.types";
import type { Vote } from "@/types/votes";
import { formatGroupedNumber } from "@/utils/number/formatGroupedNumber";

export type VoteCounts = Record<Vote, number>;

export const getVoteLegendItems = ({
  yes,
  no,
  abstain,
  absent,
}: VoteCounts): SplitBarLegendItem[] => [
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
