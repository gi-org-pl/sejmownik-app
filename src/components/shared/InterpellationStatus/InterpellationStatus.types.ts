import type { InterpellationStatusName } from "../InterpellationStatusIcon/InterpellationStatusIcon.types";

export type { InterpellationStatusName };

export type InterpellationStatusProps = {
  status: InterpellationStatusName;
  label: string;
};
