import type { SectionHeaderProps } from "./SectionHeader.types";

export const SectionHeader = ({ title }: SectionHeaderProps) => (
  <h1 className="font-(family-name:--font-heading) text-[32px] leading-10 font-bold wrap-break-word text-gi-primary">
    {title}
  </h1>
);
