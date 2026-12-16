export type InterpellationStatusName =
  | "positive"
  | "partial"
  | "negative"
  | "pending"
  | "overdue";

export type InterpellationStatusIconProps = {
  status: InterpellationStatusName;
};
