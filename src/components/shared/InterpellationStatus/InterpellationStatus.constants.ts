import voteAbsentIcon from "@/assets/vectors/vote-absent.svg";
import voteAbstainIcon from "@/assets/vectors/vote-abstain.svg";
import voteCheckIcon from "@/assets/vectors/vote-check.svg";
import voteCrossIcon from "@/assets/vectors/vote-cross.svg";
import type { InterpellationStatusName } from "./InterpellationStatus.types";

export const INTERPELLATION_STATUS_ICON_TEST_ID = "interpellation-status-icon";

type InterpellationStatusIcon = {
  iconUrl: string;
  className: string;
  maskClassName: string;
};

export const INTERPELLATION_STATUS_ICON_BY_STATUS: Record<
  InterpellationStatusName,
  InterpellationStatusIcon
> = {
  positive: {
    iconUrl: voteCheckIcon,
    maskClassName: "mask-size-[12px_12px]",
    className: "bg-gi-green text-white",
  },
  partial: {
    iconUrl: voteAbstainIcon,
    maskClassName: "mask-size-[8px_4px]",
    className: "bg-gi-ash text-gi-primary",
  },
  negative: {
    iconUrl: voteCrossIcon,
    maskClassName: "mask-size-[10px_10px]",
    className: "bg-gi-red text-white",
  },
  pending: {
    iconUrl: voteAbsentIcon,
    maskClassName: "mask-size-[10px_2px]",
    className: "border border-gi-light-gray-dark bg-white text-gi-primary",
  },
  overdue: {
    iconUrl: voteAbsentIcon,
    maskClassName: "mask-size-[10px_2px]",
    className: "border border-gi-red-hover bg-white text-gi-red-hover",
  },
};
