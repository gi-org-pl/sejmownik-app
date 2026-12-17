export type SectionHeaderNavigation =
  | { type: "none" }
  | { type: "next"; onNext: () => void; nextDisabled?: boolean }
  | {
      type: "both";
      onPrevious: () => void;
      onNext: () => void;
      previousDisabled?: boolean;
      nextDisabled?: boolean;
    };

export type SectionHeaderLevel = 1 | 2 | 3;

export type SectionHeaderProps = {
  title: string;
  level?: SectionHeaderLevel;
  navigation?: SectionHeaderNavigation;
};

export type SectionHeaderArrowDirection = "previous" | "next";
