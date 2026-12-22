import { plural, t } from "@lingui/core/macro";
import type { InterpellationStatusName } from "@/components/shared/InterpellationStatusIcon/InterpellationStatusIcon.types";

const isValidDays = (days: number | undefined): days is number =>
  days !== undefined && Number.isInteger(days) && days >= 0;

export const getInterpellationStatusLabel = (
  status: InterpellationStatusName,
  days?: number,
): string => {
  switch (status) {
    case "positive":
      return t`Odpowiedź udzielona`;
    case "partial":
      return t`Odpowiedź częściowa`;
    case "negative":
      return t`Odmowa odpowiedzi`;
    case "pending":
      return isValidDays(days)
        ? plural(days, {
            one: "Został # dzień",
            few: "Zostały # dni",
            many: "Zostało # dni",
            other: "Zostało # dni",
          })
        : t`Oczekuje na odpowiedź`;
    case "overdue":
      return isValidDays(days)
        ? plural(days, {
            one: "Po terminie o # dzień",
            other: "Po terminie o # dni",
          })
        : t`Po terminie`;
  }
};
