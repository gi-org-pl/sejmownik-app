import type { MpCardFactsProps } from "./MpCardFacts.types";

const LABEL_CLASS_NAME = "text-xs leading-4 font-normal text-gi-dark-gray";

export const MpCardFacts = ({ facts, missingValue }: MpCardFactsProps) => (
  <span className="flex flex-wrap gap-x-4 gap-y-2 border-t border-gi-light-gray-dark pt-3">
    {facts.map(({ id, value, label }) => (
      <span key={id} className="flex min-w-0 items-center gap-2">
        {value === null ? (
          <span className={LABEL_CLASS_NAME}>{missingValue}</span>
        ) : (
          <span className="font-(family-name:--font-heading) text-lg leading-6 font-bold text-gi-light-primary">
            {value}
          </span>
        )}
        <span className={LABEL_CLASS_NAME}>{label}</span>
      </span>
    ))}
  </span>
);
