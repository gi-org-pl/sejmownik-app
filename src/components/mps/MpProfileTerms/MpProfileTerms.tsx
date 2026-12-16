import { Trans, useLingui } from "@lingui/react/macro";
import {
  DEFAULT_MP_PROFILE_TERMS_LABEL_POSITION,
  DEFAULT_MP_PROFILE_TERMS_SIZE,
  MP_PROFILE_TERMS_CIRCLE_SIZE_CLASS_NAME,
  MP_PROFILE_TERMS_CURRENT_CIRCLE_CLASS_NAME,
  MP_PROFILE_TERMS_LAYOUT_CLASS_NAME,
  MP_PROFILE_TERMS_PAST_CIRCLE_CLASS_NAME,
} from "./MpProfileTerms.constants";
import type { MpProfileTermsProps } from "./MpProfileTerms.types";

export const MpProfileTerms = ({
  terms,
  currentTermNumber,
  labelPosition = DEFAULT_MP_PROFILE_TERMS_LABEL_POSITION,
  size = DEFAULT_MP_PROFILE_TERMS_SIZE,
}: MpProfileTermsProps) => {
  const { t } = useLingui();

  return (
    <div
      className={`flex min-w-0 max-w-full ${MP_PROFILE_TERMS_LAYOUT_CLASS_NAME[labelPosition]}`}
    >
      <span className="shrink-0 text-xs leading-4 font-bold text-gi-dark-gray">
        <Trans>Kadencje Sejmu</Trans>
      </span>
      {terms.length === 0 ? (
        <p className="m-0 text-sm leading-5 font-normal text-gi-dark-gray">
          <Trans>Brak danych</Trans>
        </p>
      ) : (
        <ul className="m-0 flex max-w-full list-none overflow-x-auto p-0">
          {terms.map((term, index) => {
            const isCurrent = term.number === currentTermNumber;
            const label = isCurrent
              ? t`${term.roman} kadencja, obecna`
              : t`${term.roman} kadencja`;

            return (
              <li
                key={term.number}
                aria-label={label}
                className={`shrink-0 ${index > 0 ? "-ml-1.5" : ""}`}
              >
                <span
                  aria-hidden="true"
                  className={`relative flex items-center justify-center rounded-full border-2 border-gi-ash text-xs leading-4 font-bold ${MP_PROFILE_TERMS_CIRCLE_SIZE_CLASS_NAME[size]} ${
                    isCurrent
                      ? MP_PROFILE_TERMS_CURRENT_CIRCLE_CLASS_NAME
                      : MP_PROFILE_TERMS_PAST_CIRCLE_CLASS_NAME
                  }`}
                >
                  {isCurrent ? null : (
                    <span className="absolute inset-0 rounded-full bg-gi-light-primary/10" />
                  )}
                  <span className="relative">{term.roman}</span>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
