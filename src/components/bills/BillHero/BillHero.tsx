import { AuthorshipType } from "../AuthorshipType/AuthorshipType";
import { BILL_HERO_TEST_IDS } from "./BillHero.constants";
import type { BillHeroProps } from "./BillHero.types";

export const BillHero = ({ plainTitle, title, submitter }: BillHeroProps) => {
  const submitterText = submitter?.trim();

  return (
    <header className="flex w-full min-w-0 flex-col gap-6 rounded-3xl bg-gi-ash p-6 md:gap-8 md:rounded-4xl md:p-8">
      <div className="flex max-w-220 flex-col gap-2">
        <h1 className="m-0 font-(family-name:--font-heading) text-[1.75rem] leading-9 font-bold wrap-break-word text-gi-primary md:text-[2rem] md:leading-10">
          {plainTitle}
        </h1>
        <p className="m-0 text-base leading-5 wrap-break-word text-gi-dark-gray">
          {title}
        </p>
      </div>
      {submitterText ? (
        <div data-testid={BILL_HERO_TEST_IDS.meta}>
          <AuthorshipType submitter={submitterText} />
        </div>
      ) : null}
    </header>
  );
};
