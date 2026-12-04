import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, type MockInstance, vi } from "vitest";
import { TimeChart } from "./TimeChart";
import { TIME_CHART_TEST_IDS as IDS } from "./TimeChart.constants";
import { series, TERM } from "./TimeChart.fixtures";
import type { TimeChartProps } from "./TimeChart.types";

const renderTimeChart = (props: TimeChartProps) =>
  render(
    <I18nProvider i18n={i18n}>
      <TimeChart {...props} />
    </I18nProvider>,
  );

const getTexts = (testId: string) =>
  screen.queryAllByTestId(testId).map((element) => element.textContent);

const getColumnMonths = () =>
  screen
    .queryAllByTestId(IDS.column)
    .map((column) => column.getAttribute("data-month"));

const getRowTexts = () =>
  screen
    .getAllByRole("row")
    .slice(1)
    .map((row) => Array.from(row.children, (cell) => cell.textContent));

describe("<TimeChart />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  describe("given 37 months of points", () => {
    it("renders a column for each non-zero month", () => {
      renderTimeChart({ points: TERM });

      const columns = screen.getAllByTestId(IDS.column);

      expect(columns).toHaveLength(20);
      expect(columns[0].style.height).toBe(`${(1 / 3) * 100}%`);
      expect(
        columns.find((column) => column.dataset.month === "2025-08"),
      ).toHaveStyle({ height: "100%" });
      expect(getTexts(IDS.valueLabel)).toEqual(["0", "1", "2", "3"]);
      expect(screen.getAllByTestId(IDS.gridLine)).toHaveLength(4);
      expect(warn).not.toHaveBeenCalled();
    });

    it("renders a tick for each month", () => {
      renderTimeChart({ points: TERM });

      expect(screen.getAllByTestId(IDS.tick)).toHaveLength(37);
    });

    it("renders the year labels and the dividers", () => {
      renderTimeChart({ points: TERM });

      expect(getTexts(IDS.yearLabel)).toEqual(["2023", "2024", "2025", "2026"]);
      expect(screen.getAllByTestId(IDS.divider)).toHaveLength(3);
      expect(
        Number.parseFloat(screen.getAllByTestId(IDS.yearLabel)[0].style.width),
      ).toBeCloseTo((2 / 37) * 100);
    });

    it("keeps a minimum width for every month", () => {
      renderTimeChart({ points: TERM });

      expect(screen.getByTestId(IDS.plot)).toHaveStyle({ minWidth: "592px" });
    });
  });

  describe("when the pointer is over a column", () => {
    it("shows the month and its value", async () => {
      vi.stubGlobal(
        "ResizeObserver",
        class {
          observe() {}
          unobserve() {}
          disconnect() {}
        },
      );
      renderTimeChart({ points: series("2025-08", [3]) });

      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

      fireEvent.pointerMove(screen.getByTestId(IDS.column), {
        pointerType: "mouse",
      });

      expect(await screen.findByRole("tooltip")).toHaveTextContent(
        "sierpień 2025: 3",
      );
    });
  });

  describe("given a month with value 0", () => {
    it("renders no column for it", () => {
      renderTimeChart({ points: series("2024-01", [1, 0, 2]) });

      expect(getColumnMonths()).toEqual(["2024-01", "2024-03"]);
      expect(screen.getAllByTestId(IDS.tick)).toHaveLength(3);
    });
  });

  describe("given a short series across two years", () => {
    it("places columns, ticks and the divider by month", () => {
      renderTimeChart({ points: series("2023-11", [1, 0, 2, 3]) });

      const slots = screen
        .getAllByTestId(IDS.column)
        .map((column) => column.parentElement);

      expect(slots.map((slot) => slot?.style.left)).toEqual([
        "0%",
        "50%",
        "75%",
      ]);
      expect(slots[0]?.style.width).toBe("25%");
      expect(
        screen.getAllByTestId(IDS.tick).map((tick) => tick.style.left),
      ).toEqual(["12.5%", "37.5%", "62.5%", "87.5%"]);
      expect(screen.getByTestId(IDS.divider)).toHaveStyle({ left: "50%" });
      expect(
        screen.getAllByTestId(IDS.gridLine).map((line) => line.style.top),
      ).toEqual([
        "100%",
        `${(1 - 1 / 3) * 100}%`,
        `${(1 - 2 / 3) * 100}%`,
        "0%",
      ]);
    });
  });

  describe("given no points", () => {
    it('renders "Brak danych do wykresu"', () => {
      renderTimeChart({ points: [] });

      expect(screen.getByText("Brak danych do wykresu")).toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(screen.queryByRole("table")).not.toBeInTheDocument();
    });
  });

  describe("given all values 0", () => {
    it("renders the axis and no columns", () => {
      renderTimeChart({ points: series("2024-01", [0, 0, 0]) });

      expect(getTexts(IDS.valueLabel)).toEqual(["0", "1"]);
      expect(screen.queryByTestId(IDS.column)).not.toBeInTheDocument();
      expect(screen.getByRole("img")).toHaveAccessibleDescription(
        "Okres: styczeń 2024 – marzec 2024. Wartość w każdym miesiącu: 0.",
      );
    });
  });

  describe("given a missing month in the series", () => {
    it("draws it as 0 and warns in development", () => {
      renderTimeChart({
        points: [
          { month: "2024-01", value: 1 },
          { month: "2024-03", value: 2 },
        ],
      });

      expect(screen.getAllByTestId(IDS.tick)).toHaveLength(3);
      expect(getColumnMonths()).toEqual(["2024-01", "2024-03"]);
      expect(getRowTexts()[1]).toEqual(["luty 2024", "brak danych"]);
      expect(warn).toHaveBeenCalledWith(
        "TimeChart: missing months drawn as 0 (2024-02)",
      );
    });
  });

  describe("given unsorted points", () => {
    it("draws them in month order", () => {
      renderTimeChart({ points: series("2024-01", [1, 2, 3]).reverse() });

      expect(getColumnMonths()).toEqual(["2024-01", "2024-02", "2024-03"]);
      expect(warn).toHaveBeenCalledWith(
        "TimeChart: unsorted points sorted by month",
      );
    });
  });

  describe("given an invalid value", () => {
    it("draws it as 0 and warns in development", () => {
      renderTimeChart({
        points: series("2024-01", [-3, Number.NaN, 1.5, 2]),
      });

      expect(getColumnMonths()).toEqual(["2024-04"]);
      expect(getRowTexts().map(([, value]) => value)).toEqual([
        "-3",
        "NaN",
        "1.5",
        "2",
      ]);
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining("invalid values drawn as 0"),
      );
    });

    it("says there is no data when the value is missing", () => {
      renderTimeChart({
        points: [{ month: "2024-01", value: undefined as unknown as number }],
      });

      expect(getRowTexts()).toEqual([["styczeń 2024", "brak danych"]]);
    });
  });

  describe("given only malformed months", () => {
    it("renders the empty state and still lists them", () => {
      renderTimeChart({ points: [{ month: "2024-13", value: 4 }] });

      expect(screen.getByText("Brak danych do wykresu")).toBeInTheDocument();
      expect(getRowTexts()).toEqual([["2024-13", "4"]]);
    });
  });

  describe("given a repeated month", () => {
    it("draws it once and lists both rows", () => {
      renderTimeChart({
        points: [
          { month: "2024-01", value: 1 },
          { month: "2024-01", value: 2 },
        ],
      });

      expect(screen.getAllByTestId(IDS.column)).toHaveLength(1);
      expect(getRowTexts()).toHaveLength(2);
    });
  });

  describe("given a single month", () => {
    it("renders one column and one year label", () => {
      renderTimeChart({ points: series("2024-01", [2]) });

      expect(screen.getAllByTestId(IDS.column)).toHaveLength(1);
      expect(getTexts(IDS.yearLabel)).toEqual(["2024"]);
      expect(screen.getByTestId(IDS.yearLabel)).toHaveClass("justify-center");
      expect(screen.queryByTestId(IDS.divider)).not.toBeInTheDocument();
      expect(screen.getByRole("img")).toHaveAccessibleDescription(
        "Okres: styczeń 2024. Łącznie: 2. Najwięcej: styczeń 2024 (2).",
      );
    });
  });

  describe("given a year with one month at an edge", () => {
    it("aligns its label to that edge", () => {
      renderTimeChart({
        points: series(
          "2023-12",
          Array.from({ length: 14 }, () => 1),
        ),
      });

      const labels = screen.getAllByTestId(IDS.yearLabel);

      expect(labels[0]).toHaveClass("justify-start");
      expect(labels[1]).toHaveClass("justify-center");
      expect(labels[2]).toHaveClass("justify-end");
      for (const divider of screen.getAllByTestId(IDS.divider)) {
        expect(divider).toHaveClass("h-42.5");
      }
    });
  });

  describe("given only invalid or missing values", () => {
    it.each([
      [series("2024-01", [Number.NaN, -3])],
      [
        [
          { month: "2024-01", value: 0 },
          { month: "2024-03", value: 0 },
        ],
      ],
    ])("does not claim that every month was 0", (points) => {
      renderTimeChart({ points });

      const image = screen.getByRole("img");

      expect(image).toHaveAccessibleDescription(
        expect.stringContaining("Brak poprawnych danych dla części miesięcy."),
      );
      expect(image).not.toHaveAccessibleDescription(
        expect.stringContaining("w każdym miesiącu"),
      );
    });
  });

  describe("given partly invalid values", () => {
    it("says that the summary is incomplete", () => {
      renderTimeChart({ points: series("2024-01", [2, -3]) });

      expect(screen.getByRole("img")).toHaveAccessibleDescription(
        "Okres: styczeń 2024 – luty 2024. Łącznie: 2. Najwięcej: styczeń 2024 (2). Brak poprawnych danych dla części miesięcy.",
      );
    });
  });

  describe("given repeated or malformed rows beside valid months", () => {
    it.each([
      [2, "Okres: styczeń 2024. Łącznie: 2. Najwięcej: styczeń 2024 (2)."],
      [0, "Okres: styczeń 2024. Wartość w każdym miesiącu: 0."],
    ])("does not say that data is missing", (value, description) => {
      renderTimeChart({
        points: [
          { month: "2024-01", value },
          { month: "2024-01", value: 5 },
          { month: "2024-13", value: 4 },
        ],
      });

      expect(screen.getByRole("img")).toHaveAccessibleDescription(description);
    });
  });

  describe("given a blank aria-label", () => {
    it("uses the default name", () => {
      renderTimeChart({ points: TERM, "aria-label": "  " });

      expect(
        screen.getByRole("img", { name: "Wykres miesięczny" }),
      ).toBeInTheDocument();
    });
  });

  describe("given production", () => {
    it("does not warn", () => {
      vi.stubEnv("DEV", false);

      renderTimeChart({ points: series("2024-01", [-1]) });

      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("accessibility", () => {
    it("is exposed as an image with a description", () => {
      renderTimeChart({
        points: TERM,
        "aria-label": "Interpelacje w miesiącu",
      });

      const image = screen.getByRole("img", {
        name: "Interpelacje w miesiącu",
      });

      expect(image).toHaveAccessibleDescription(
        "Okres: listopad 2023 – listopad 2026. Łącznie: 22. Najwięcej: sierpień 2025 (3).",
      );
    });

    it("names the earliest of equally high months", () => {
      renderTimeChart({ points: series("2024-01", [1, 2, 2]) });

      expect(screen.getByRole("img")).toHaveAccessibleDescription(
        expect.stringContaining("Najwięcej: luty 2024 (2)."),
      );
    });

    it("has a default name", () => {
      renderTimeChart({ points: TERM });

      expect(
        screen.getByRole("img", { name: "Wykres miesięczny" }),
      ).toBeInTheDocument();
    });

    it("provides a hidden table with every month and value", () => {
      renderTimeChart({
        points: TERM,
        "aria-label": "Interpelacje w miesiącu",
      });

      const table = screen.getByRole("table", {
        name: "Interpelacje w miesiącu",
      });
      const rows = getRowTexts();

      expect(table.parentElement).toHaveClass("sr-only");
      expect(screen.getByRole("img")).not.toContainElement(table);
      expect(rows).toHaveLength(37);
      expect(rows[0]).toEqual(["listopad 2023", "0"]);
      expect(rows[21]).toEqual(["sierpień 2025", "3"]);
    });

    it("has nothing focusable", () => {
      const { container } = renderTimeChart({ points: TERM });

      expect(
        container.querySelector("a, button, input, [tabindex]"),
      ).toBeNull();
    });
  });
});
