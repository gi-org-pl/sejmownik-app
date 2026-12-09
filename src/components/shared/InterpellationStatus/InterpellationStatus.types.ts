export type InterpellationStatusName =
  | "positive"
  | "partial"
  | "negative"
  | "pending"
  | "overdue";

export type InterpellationStatusProps = {
  status: InterpellationStatusName;
  label: string;
};
