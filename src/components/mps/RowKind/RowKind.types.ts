export type RowKindName = "debate" | "statement" | "question" | "procedural";

export type RowKindProps = {
  kind: RowKindName;
  label: string;
};
