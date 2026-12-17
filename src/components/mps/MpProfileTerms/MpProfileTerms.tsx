import { Trans, useLingui } from "@lingui/react/macro";
import { type CSSProperties, useId } from "react";
import { twMerge } from "tailwind-merge";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { toRomanNumeral } from "@/utils/number/toRomanNumeral";
import {
  DEFAULT_MP_PROFILE_TERMS_LABEL_POSITION,
  DEFAULT_MP_PROFILE_TERMS_SIZE,
  MP_PROFILE_TERMS_CIRCLE_SIZE_CLASS_NAME,
  MP_PROFILE_TERMS_CURRENT_CIRCLE_CLASS_NAME,
  MP_PROFILE_TERMS_LAYOUT_CLASS_NAME,
  MP_PROFILE_TERMS_PAST_CIRCLE_CLASS_NAME,
  MP_PROFILE_TERMS_ROW_WIDTH_CLASS_NAME,
} from "./MpProfileTerms.constants";
import type { MpProfileTermsProps } from "./MpProfileTerms.types";

export const MpProfileTerms = ({
  terms,
  currentTermNumber,
  labelPosition = DEFAULT_MP_PROFILE_TERMS_LABEL_POSITION,
  size = DEFAULT_MP_PROFILE_TERMS_SIZE,
}: MpProfileTermsProps) => {
  const { t } = useLingui();
  const labelId = useId();

  return (
    <div
      className={twMerge(
        "flex min-w-0 max-w-full",
        MP_PROFILE_TERMS_LAYOUT_CLASS_NAME[labelPosition],
      )}
    >
      <span
        id={labelId}
        className="shrink-0 text-xs leading-4 font-bold text-gi-dark-gray"
      >
        <Trans>Kadencje Sejmu</Trans>
      </span>
      {terms.length === 0 ? (
        <p className="m-0 text-sm leading-5 font-normal text-gi-dark-gray">
          <Trans>Brak danych</Trans>
        </p>
      ) : (
        <div
          className={`@container min-w-0 max-w-full ${MP_PROFILE_TERMS_ROW_WIDTH_CLASS_NAME}`}
          style={{ "--terms": terms.length } as CSSProperties}
        >
          <ul
            aria-labelledby={labelId}
            tabIndex={0}
            className={twMerge(
              "m-0 flex max-w-full list-none overflow-x-auto p-0",
              FOCUS_CLASS_NAME,
            )}
          >
            {terms.map((term, index) => {
              const isCurrent = term === currentTermNumber;
              const roman = toRomanNumeral(term);
              const label = isCurrent
                ? t`${roman} kadencja, obecna`
                : t`${roman} kadencja`;

              return (
                <li
                  key={term}
                  aria-label={label}
                  className={twMerge("shrink-0", index > 0 && "-ml-1.5")}
                >
                  <span
                    aria-hidden="true"
                    className={twMerge(
                      "relative flex items-center justify-center rounded-full border-2 border-gi-ash text-xs leading-4 font-bold",
                      MP_PROFILE_TERMS_CIRCLE_SIZE_CLASS_NAME[size],
                      isCurrent
                        ? MP_PROFILE_TERMS_CURRENT_CIRCLE_CLASS_NAME
                        : MP_PROFILE_TERMS_PAST_CIRCLE_CLASS_NAME,
                    )}
                  >
                    {isCurrent ? null : (
                      <span className="absolute inset-0 rounded-full bg-gi-light-primary/10" />
                    )}
                    <span className="relative">{roman}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};
