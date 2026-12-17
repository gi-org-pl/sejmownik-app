export type BillChangeListAudience = {
  label: string;
  count?: number;
};

export type BillChangeListProps = {
  paragraphs: string[];
  audiences?: BillChangeListAudience[];
  showAiNote?: boolean;
};
