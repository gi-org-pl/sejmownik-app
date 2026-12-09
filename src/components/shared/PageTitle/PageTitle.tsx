import type { PageTitleProps } from "./PageTitle.types";

export const PageTitle = ({ title }: PageTitleProps) => (
  <h1 className="font-(family-name:--font-heading) text-[32px] leading-10 font-bold wrap-break-word text-gi-primary">
    {title}
  </h1>
);
