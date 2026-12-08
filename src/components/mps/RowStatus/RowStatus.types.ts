export type RowStatusTone =
  | "positive"
  | "partial"
  | "negative"
  | "pending"
  | "overdue";

export type RowStatusProps = {
  tone: RowStatusTone;
  label: string;
};
