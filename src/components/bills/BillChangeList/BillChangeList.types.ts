export type BillChangeListAudience = {
  label: string;
  count?: number;
};

export type BillChangeListHeadingLevel = 2 | 3 | 4;

export type BillChangeListProps = {
  paragraphs: string[];
  audiences?: BillChangeListAudience[];
  showAiNote?: boolean;
  headingLevel?: BillChangeListHeadingLevel;
};
