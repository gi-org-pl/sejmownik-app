import { Trans, useLingui } from "@lingui/react/macro";
import { formatGroupedNumber } from "@/utils/number/formatGroupedNumber";
import { formatMonth } from "../utils/formatMonth";
import type { TimeChartRow } from "../utils/normalizePoints";

type TimeChartTableProps = {
  caption: string;
  rows: TimeChartRow[];
};

export const TimeChartTable = ({ caption, rows }: TimeChartTableProps) => {
  const { t } = useLingui();

  return (
    <div className="sr-only">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">
              <Trans>Miesiąc</Trans>
            </th>
            <th scope="col">
              <Trans>Wartość</Trans>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ month, value }, index) => (
            <tr key={`${month}-${index}`}>
              <th scope="row">{formatMonth(month)}</th>
              <td>
                {value === null || value === undefined
                  ? t`brak danych`
                  : formatGroupedNumber(value)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
