import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, type MockInstance, vi } from "vitest";
import { SPLIT_BAR_LEGEND_TEST_IDS as LEGEND_IDS } from "@/components/shared/SplitBarLegend/SplitBarLegend";
import { SPLIT_BAR_TEST_IDS as IDS, SplitBar } from "./SplitBar";
import type { SplitBarProps, SplitBarSegment } from "./SplitBar.types";

const ANSWERS: SplitBarSegment[] = [
  { id: "full", label: "udzielona", value: 14, tone: "positive" },
  { id: "partial", label: "częściowa", value: 3, tone: "caution" },
  { id: "refused", label: "odmowna", value: 1, tone: "negative" },
  { id: "none", label: "brak odpowiedzi", value: 4, tone: "neutral" },
];

const withValues = (...values: number[]): SplitBarSegment[] =>
  ANSWERS.map((segment, index) => ({ ...segment, value: values[index] }));

const renderSplitBar = (props: SplitBarProps) =>
  render(
    <I18nProvider i18n={i18n}>
      <SplitBar {...props} />
    </I18nProvider>,
  );

const getLegendTexts = () =>
  screen.getAllByRole("listitem").map((item) => item.textContent);

describe("<SplitBar />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  describe("given four segments", () => {
    it("renders one bar segment per non-zero value", () => {
      renderSplitBar({ segments: ANSWERS });

      const segments = screen.getAllByTestId(IDS.segment);

      expect(segments).toHaveLength(4);
      expect(Number.parseFloat(segments[0].style.width)).toBeCloseTo(
        (14 / 22) * 100,
      );
      expect(warn).not.toHaveBeenCalled();
    });

    it("renders a legend entry per segment with label and number", () => {
      renderSplitBar({ segments: ANSWERS });

      expect(getLegendTexts()).toEqual([
        "14 udzielona",
        "3 częściowa",
        "1 odmowna",
        "4 brak odpowiedzi",
      ]);
    });

    it("renders segments in the given order", () => {
      renderSplitBar({ segments: [...ANSWERS].reverse() });

      const tones = [
        "bg-transparent",
        "bg-gi-red",
        "bg-gi-navy",
        "bg-gi-green",
      ];

      screen.getAllByTestId(IDS.segment).forEach((segment, index) => {
        expect(segment).toHaveClass(tones[index]);
      });
      screen.getAllByTestId(LEGEND_IDS.marker).forEach((marker, index) => {
        expect(marker).toHaveClass(index === 0 ? "bg-white" : tones[index]);
      });
      expect(getLegendTexts()[0]).toBe("4 brak odpowiedzi");
    });
  });

  describe("given the default size", () => {
    it("renders the large bar", () => {
      renderSplitBar({ segments: ANSWERS });

      expect(screen.getByTestId(IDS.bar)).toHaveClass("h-6");
    });
  });

  describe("given size small", () => {
    it("renders the small bar", () => {
      renderSplitBar({ segments: ANSWERS, size: "small" });

      const bar = screen.getByTestId(IDS.bar);

      expect(bar).toHaveClass("h-4");
      expect(bar).not.toHaveClass("h-6");
    });
  });

  describe("given the default legend", () => {
    it("renders SplitBarLegend with markers", () => {
      renderSplitBar({ segments: ANSWERS });

      expect(screen.getAllByTestId(LEGEND_IDS.marker)).toHaveLength(4);
      expect(
        screen.queryByTestId(LEGEND_IDS.separator),
      ).not.toBeInTheDocument();
    });
  });

  describe("given legend slash", () => {
    it("renders SplitBarLegend with slashes", () => {
      renderSplitBar({ segments: ANSWERS, legend: "slash" });

      expect(screen.getAllByTestId(LEGEND_IDS.separator)).toHaveLength(3);
      expect(screen.queryByTestId(LEGEND_IDS.marker)).not.toBeInTheDocument();
    });
  });

  describe("given legend none", () => {
    it("renders the bar without a legend", () => {
      renderSplitBar({ segments: ANSWERS, legend: "none" });

      expect(screen.getAllByTestId(IDS.segment)).toHaveLength(4);
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
  });

  describe("given the five bill segments", () => {
    it("renders five segments in their tones", () => {
      renderSplitBar({
        segments: [
          {
            id: "enacted",
            label: "weszły w życie",
            value: 368,
            tone: "enacted",
          },
          { id: "pending", label: "czekają", value: 23, tone: "pending" },
          { id: "vetoed", label: "zawetowane", value: 21, tone: "vetoed" },
          {
            id: "progress",
            label: "w pracach Sejmu",
            value: 610,
            tone: "inProgress",
          },
          { id: "rejected", label: "odrzucone", value: 182, tone: "neutral" },
        ],
      });

      const tones = [
        "bg-gi-primary",
        "bg-gi-secondary",
        "bg-gi-orange",
        "bg-gi-ash",
        "bg-transparent",
      ];

      screen.getAllByTestId(IDS.segment).forEach((segment, index) => {
        expect(segment).toHaveClass(tones[index]);
      });
    });
  });

  describe("given a segment with value 0", () => {
    it("omits it from the bar and keeps it in the legend", () => {
      renderSplitBar({ segments: withValues(14, 0, 1, 4) });

      expect(screen.getAllByTestId(IDS.segment)).toHaveLength(3);
      expect(getLegendTexts()[1]).toBe("0 częściowa");
    });
  });

  describe("given only one non-zero segment", () => {
    it("fills the whole bar", () => {
      renderSplitBar({ segments: withValues(22, 0, 0, 0) });

      expect(screen.getByTestId(IDS.segment)).toHaveStyle({ width: "100%" });
    });
  });

  describe("given a very small non-zero segment", () => {
    it("keeps it in the bar", () => {
      renderSplitBar({ segments: withValues(187, 170, 4, 12) });
      const segments = screen.getAllByTestId(IDS.segment);

      expect(segments).toHaveLength(4);
      expect(Number.parseFloat(segments[2].style.width)).toBeCloseTo(2);
    });
  });

  describe("given all values 0", () => {
    it("renders an empty track and a legend of zeros", () => {
      renderSplitBar({ segments: withValues(0, 0, 0, 0) });

      expect(screen.getByTestId(IDS.bar)).toHaveClass(
        "bg-white",
        "border-gi-gray",
      );
      expect(screen.queryByTestId(IDS.segment)).not.toBeInTheDocument();
      expect(getLegendTexts()).toEqual([
        "0 udzielona",
        "0 częściowa",
        "0 odmowna",
        "0 brak odpowiedzi",
      ]);
    });
  });

  describe("given an invalid value", () => {
    it("treats it as 0 in the bar and warns in development", () => {
      renderSplitBar({ segments: withValues(14, -3, Number.NaN, 4) });

      expect(screen.getAllByTestId(IDS.segment)).toHaveLength(2);
      expect(getLegendTexts()[1]).toBe("-3 częściowa");
      expect(getLegendTexts()[2]).toBe("NaN odmowna");
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining("partial: -3, refused: NaN"),
      );
    });

    it("says there is no data when the value is missing", () => {
      renderSplitBar({
        segments: withValues(14, undefined as unknown as number, 1, 4),
      });

      expect(screen.getAllByTestId(IDS.segment)).toHaveLength(3);
      expect(getLegendTexts()[1]).toBe("brak danych częściowa");
      expect(warn).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a repeated id", () => {
    it("draws every segment and warns in development", () => {
      renderSplitBar({ segments: [ANSWERS[0], ANSWERS[0]] });

      expect(screen.getAllByTestId(IDS.segment)).toHaveLength(2);
      expect(screen.getAllByRole("listitem")).toHaveLength(2);
      expect(warn).toHaveBeenCalledWith("SplitBar: repeated segment id (full)");
    });
  });

  describe("given production", () => {
    it("does not warn", () => {
      vi.stubEnv("DEV", false);

      renderSplitBar({ segments: withValues(-1, 1, 1, 1) });

      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given no segments", () => {
    it("renders nothing", () => {
      const { container } = renderSplitBar({ segments: [] });

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given a large value", () => {
    it("groups the number in the legend", () => {
      renderSplitBar({ segments: withValues(1234, 3, 1, 4) });

      expect(screen.getAllByRole("listitem")[0]).toHaveTextContent(
        "1 234 udzielona",
      );
    });
  });

  describe("accessibility", () => {
    it("exposes the legend as a list of label and number", () => {
      renderSplitBar({
        segments: ANSWERS,
        "aria-label": "Odpowiedzi na interpelacje",
      });

      expect(
        screen.getByRole("list", { name: "Odpowiedzi na interpelacje" }),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("listitem")).toHaveLength(4);
    });

    it("hides the bar from assistive technology", () => {
      renderSplitBar({ segments: ANSWERS });

      expect(screen.getByTestId(IDS.bar)).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("has nothing focusable", () => {
      const { container } = renderSplitBar({ segments: ANSWERS });

      expect(
        container.querySelector("a, button, input, [tabindex]"),
      ).toBeNull();
    });
  });
});
