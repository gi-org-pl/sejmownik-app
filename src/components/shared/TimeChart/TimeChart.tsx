import { Trans, useLingui } from "@lingui/react/macro";
import { useEffect, useId, useMemo } from "react";
import { formatGroupedNumber } from "@/utils/number/formatGroupedNumber";
import type { TimeChartPoint, TimeChartProps } from "./TimeChart.types";
import { TimeChartPlot } from "./TimeChartPlot/TimeChartPlot";
import { TimeChartTable } from "./TimeChartTable/TimeChartTable";
import { formatMonth } from "./utils/formatMonth";
import { getSummary } from "./utils/getSummary";
import { normalizePoints } from "./utils/normalizePoints";

export const TimeChart = ({
  points,
  "aria-label": ariaLabel,
}: TimeChartProps) => {
  const { t } = useLingui();
  const descriptionId = useId();
  const { months, rows, problems, isIncomplete } = useMemo(
    () => normalizePoints(points),
    [points],
  );

  useEffect(() => {
    if (import.meta.env.DEV && problems.length > 0) {
      console.warn(`TimeChart: ${problems.join("; ")}`);
    }
  }, [problems]);

  const name = ariaLabel?.trim() || t`Wykres miesięczny`;

  const getDescription = (drawn: TimeChartPoint[]): string => {
    const summary = getSummary(drawn);
    const { first, last, peak } = summary;
    const period =
      drawn.length === 1
        ? formatMonth(first)
        : `${formatMonth(first)} – ${formatMonth(last)}`;
    const incompleteNote = t`Brak poprawnych danych dla części miesięcy.`;

    if (peak.value === 0) {
      return isIncomplete
        ? `${t`Okres: ${period}.`} ${incompleteNote}`
        : t`Okres: ${period}. Wartość w każdym miesiącu: 0.`;
    }

    const total = formatGroupedNumber(summary.total);
    const peakMonth = formatMonth(peak.month);
    const peakValue = formatGroupedNumber(peak.value);
    const sentence = t`Okres: ${period}. Łącznie: ${total}. Najwięcej: ${peakMonth} (${peakValue}).`;

    return isIncomplete ? `${sentence} ${incompleteNote}` : sentence;
  };

  return (
    <div className="relative w-full min-w-0">
      {months.length > 0 ? (
        <>
          <TimeChartPlot
            months={months}
            name={name}
            descriptionId={descriptionId}
          />
          <p id={descriptionId} className="sr-only">
            {getDescription(months)}
          </p>
        </>
      ) : (
        <p className="flex h-53.5 w-full items-center justify-center text-sm text-gi-dark-gray">
          <Trans>Brak danych do wykresu</Trans>
        </p>
      )}
      {rows.length > 0 && <TimeChartTable caption={name} rows={rows} />}
    </div>
  );
};
