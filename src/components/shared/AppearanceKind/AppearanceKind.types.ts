export type AppearanceKindName =
  | "debate"
  | "statement"
  | "question"
  | "procedural";

export type AppearanceKindProps = {
  kind: AppearanceKindName;
  label: string;
};
