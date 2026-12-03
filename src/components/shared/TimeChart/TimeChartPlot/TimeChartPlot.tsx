import { Tooltip } from "@gi-org-pl/athena";
import { formatGroupedNumber } from "@/utils/number/formatGroupedNumber";
import { TIME_CHART_TEST_IDS } from "../TimeChart.constants";
import type { TimeChartPoint } from "../TimeChart.types";
import { formatMonth } from "../utils/formatMonth";
import { getAxisTicks } from "../utils/getAxisTicks";
import { getYearSpans, type YearSpan } from "../utils/getYearSpans";

const MIN_MONTH_WIDTH_PX = 16;

type TimeChartPlotProps = {
  months: TimeChartPoint[];
  name: string;
  descriptionId: string;
};

const getYearAlignment = (
  { start, length }: YearSpan,
  monthCount: number,
): string => {
  if (length > 1 || monthCount === 1) {
    return "justify-center";
  }

  return start === 0 ? "justify-start" : "justify-end";
};

export const TimeChartPlot = ({
  months,
  name,
  descriptionId,
}: TimeChartPlotProps) => {
  const ticks = getAxisTicks(
    months.reduce((highest, { value }) => Math.max(highest, value), 0),
  );
  const top = ticks[ticks.length - 1];
  const monthCount = months.length;
  const { spans, dividers } = getYearSpans(months.map(({ month }) => month));
  const toPercent = (count: number) => `${(count / monthCount) * 100}%`;
  const bordersSingleMonthEdge = (index: number) =>
    spans.some(
      ({ start, length }) =>
        length === 1 &&
        ((start === 0 && index === 1) ||
          (start === index && index === monthCount - 1)),
    );

  return (
    <div
      role="img"
      aria-label={name}
      aria-describedby={descriptionId}
      className="flex h-53.5 w-full gap-2"
    >
      <div className="mt-2.5 flex h-37.5 min-w-8 shrink-0 flex-col-reverse justify-between text-xs text-gi-dark-gray">
        {ticks.map((tick) => (
          <span
            key={tick}
            data-testid={TIME_CHART_TEST_IDS.valueLabel}
            className="flex h-0 items-center justify-end whitespace-nowrap"
          >
            {formatGroupedNumber(tick)}
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden">
        <div
          data-testid={TIME_CHART_TEST_IDS.plot}
          className="relative h-full"
          style={{ minWidth: `${monthCount * MIN_MONTH_WIDTH_PX}px` }}
        >
          <div className="absolute inset-x-0 top-2.5 h-37.5">
            {ticks.map((tick) => (
              <div
                key={tick}
                data-testid={TIME_CHART_TEST_IDS.gridLine}
                className={`absolute inset-x-0 h-px ${tick === 0 ? "bg-gi-gray" : "bg-gi-ash"}`}
                style={{ top: `${(1 - tick / top) * 100}%` }}
              />
            ))}
          </div>
          {dividers.map((index) => (
            <div
              key={months[index].month}
              data-testid={TIME_CHART_TEST_IDS.divider}
              className={`absolute top-2.5 w-px bg-gi-dark-ash ${bordersSingleMonthEdge(index) ? "h-42.5" : "h-45.5"}`}
              style={{ left: toPercent(index) }}
            />
          ))}
          {months.map(({ month, value }, index) =>
            value > 0 ? (
              <div
                key={month}
                className="absolute top-2.5 flex h-37.5 items-end justify-center"
                style={{ left: toPercent(index), width: toPercent(1) }}
              >
                <Tooltip
                  content={`${formatMonth(month)}: ${formatGroupedNumber(value)}`}
                  data-testid={TIME_CHART_TEST_IDS.column}
                  data-month={month}
                  className="block w-2/3 max-w-5 cursor-default rounded-t bg-gi-primary"
                  style={{ height: `${(value / top) * 100}%` }}
                >
                  {null}
                </Tooltip>
              </div>
            ) : null,
          )}
          {months.map(({ month }, index) => (
            <div
              key={month}
              data-testid={TIME_CHART_TEST_IDS.tick}
              className="absolute top-40.25 h-1.25 w-px bg-gi-gray"
              style={{ left: toPercent(index + 0.5) }}
            />
          ))}
          {spans.map((span) => (
            <div
              key={span.year}
              data-testid={TIME_CHART_TEST_IDS.yearLabel}
              className={`absolute top-45.5 flex text-[0.8125rem] leading-3.75 font-bold whitespace-nowrap text-gi-primary ${getYearAlignment(span, monthCount)}`}
              style={{
                left: toPercent(span.start),
                width: toPercent(span.length),
              }}
            >
              {span.year}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
