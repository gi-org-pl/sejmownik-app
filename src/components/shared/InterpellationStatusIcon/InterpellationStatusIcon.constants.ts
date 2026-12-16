import type { Vote } from "@/types/votes";
import type { InterpellationStatusName } from "./InterpellationStatusIcon.types";

export const INTERPELLATION_STATUS_ICON_TEST_ID = "interpellation-status-icon";

export const VOTE_BY_INTERPELLATION_STATUS: Record<
  Exclude<InterpellationStatusName, "overdue">,
  Vote
> = {
  positive: "yes",
  partial: "abstain",
  negative: "no",
  pending: "absent",
};

export const hasInterpellationStatusIcon = (status: InterpellationStatusName) =>
  status === "overdue" || Object.hasOwn(VOTE_BY_INTERPELLATION_STATUS, status);
