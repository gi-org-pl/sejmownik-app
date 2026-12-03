import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, type MockInstance, vi } from "vitest";
import { SPLIT_BAR_TEST_IDS as IDS, SplitBar } from "./SplitBar";
import type { SplitBarProps, SplitBarSegment } from "./SplitBar.types";

const ANSWERS: SplitBarSegment[] = [
  { id: "full", label: "Udzielona", value: 14, tone: "positive" },
  { id: "partial", label: "Częściowa", value: 3, tone: "caution" },
  { id: "refused", label: "Odmowna", value: 1, tone: "negative" },
  { id: "none", label: "Brak odpowiedzi", value: 4, tone: "neutral" },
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
        "Udzielona: 14",
        "Częściowa: 3",
        "Odmowna: 1",
        "Brak odpowiedzi: 4",
      ]);
    });

    it("renders segments in the given order", () => {
      renderSplitBar({ segments: [...ANSWERS].reverse() });

      const tones = [
        "bg-transparent",
        "bg-gi-red",
        "bg-gi-orange",
        "bg-gi-green",
      ];

      screen.getAllByTestId(IDS.segment).forEach((segment, index) => {
        expect(segment).toHaveClass(tones[index]);
      });
      screen.getAllByTestId(IDS.dot).forEach((dot, index) => {
        expect(dot).toHaveClass(index === 0 ? "bg-gi-dark-ash" : tones[index]);
      });
      expect(getLegendTexts()[0]).toBe("Brak odpowiedzi: 4");
    });
  });

  describe("given a segment with value 0", () => {
    it("omits it from the bar and keeps it in the legend", () => {
      renderSplitBar({ segments: withValues(14, 0, 1, 4) });

      expect(screen.getAllByTestId(IDS.segment)).toHaveLength(3);
      expect(getLegendTexts()[1]).toBe("Częściowa: 0");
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
        "Udzielona: 0",
        "Częściowa: 0",
        "Odmowna: 0",
        "Brak odpowiedzi: 0",
      ]);
    });
  });

  describe("given an invalid value", () => {
    it("treats it as 0 in the bar and warns in development", () => {
      renderSplitBar({ segments: withValues(14, -3, Number.NaN, 4) });

      expect(screen.getAllByTestId(IDS.segment)).toHaveLength(2);
      expect(getLegendTexts()[1]).toBe("Częściowa: -3");
      expect(getLegendTexts()[2]).toBe("Odmowna: NaN");
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining("partial: -3, refused: NaN"),
      );
    });

    it("says there is no data when the value is missing", () => {
      renderSplitBar({
        segments: withValues(14, undefined as unknown as number, 1, 4),
      });

      expect(screen.getAllByTestId(IDS.segment)).toHaveLength(3);
      expect(getLegendTexts()[1]).toBe("Częściowa: brak danych");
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
        "Udzielona: 1 234",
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
