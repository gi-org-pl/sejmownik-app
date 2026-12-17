export type ReportRowChange =
  | { type: "increase"; label: string }
  | { type: "decrease"; label: string }
  | { type: "first" };

export type ReportRowProps = {
  year: number;
  amount: string | null;
  share: number | null;
  change: ReportRowChange | null;
  isLatest: boolean;
  documentUrl: string | null;
};
