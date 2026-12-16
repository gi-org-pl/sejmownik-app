export type MpCardFact = {
  id: "participation" | "interpellations";
  value: string | null;
  label: string;
};

export type MpCardFactsProps = {
  facts: MpCardFact[];
  missingValue: string;
};
