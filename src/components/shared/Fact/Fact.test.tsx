import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { Fact } from "./Fact";
import type { FactProps } from "./Fact.types";

const renderFact = (props: FactProps) =>
  render(
    <I18nProvider i18n={i18n}>
      <Fact {...props} />
    </I18nProvider>,
  );

const fill = (overrides: Partial<FactProps> = {}): FactProps =>
  ({
    kind: "fill",
    label: "Głosowania",
    percent: 98,
    ...overrides,
  }) as FactProps;

const position = (overrides: Partial<FactProps> = {}): FactProps =>
  ({
    kind: "position",
    label: "Interpelacje",
    value: 117,
    position: 80,
    medianPosition: 50,
    typicalRange: { from: 33, to: 66 },
    ...overrides,
  }) as FactProps;

describe("<Fact />", () => {
  describe("given kind fill, layout stacked", () => {
    it("renders label, value and a bar filled to the percent", () => {
      renderFact(fill());

      expect(screen.getByText("Głosowania")).toBeInTheDocument();
      expect(screen.getByText("98%")).toBeInTheDocument();
      expect(screen.getByTestId("fact-fill")).toHaveStyle({ width: "98%" });
    });

    it("shows label and value in one row above the bar", () => {
      renderFact(fill());

      const row = screen.getByText("Głosowania").parentElement;

      expect(row).toContainElement(screen.getByText("98%"));
      expect(row).not.toContainElement(screen.getByTestId("fact-track"));
    });

    it("renders an empty fill and 0% for percent 0", () => {
      renderFact(fill({ percent: 0 } as Partial<FactProps>));

      expect(screen.getByText("0%")).toBeInTheDocument();
      expect(screen.getByTestId("fact-fill")).toHaveStyle({ width: "0%" });
    });

    it("clamps the drawn fill but shows the rounded given value", () => {
      renderFact(fill({ percent: 120.4 } as Partial<FactProps>));

      expect(screen.getByText("120%")).toBeInTheDocument();
      expect(screen.getByTestId("fact-fill")).toHaveStyle({ width: "100%" });
    });
  });

  describe("given kind fill with percent null", () => {
    it('renders "brak danych" and an empty track', () => {
      renderFact(fill({ percent: null } as Partial<FactProps>));

      expect(screen.getByText("brak danych")).toBeInTheDocument();
      expect(screen.getByTestId("fact-track")).toBeInTheDocument();
      expect(screen.queryByTestId("fact-fill")).not.toBeInTheDocument();
    });
  });

  describe("given layout inline", () => {
    it("renders label, bar and value in one row", () => {
      renderFact(fill({ layout: "inline" }));

      const row = screen.getByText("Głosowania").parentElement;

      expect(row).toContainElement(screen.getByText("98%"));
      expect(row).toContainElement(screen.getByTestId("fact-track"));
    });
  });

  describe("given layout barOnly", () => {
    it("renders only the bar visually", () => {
      renderFact(fill({ layout: "barOnly" }));

      expect(screen.getByText("Głosowania")).toHaveClass("sr-only");
      expect(screen.getByText("98%")).toHaveClass("sr-only");
      expect(screen.getByTestId("fact-track")).toBeInTheDocument();
    });

    it("keeps the label and value available to assistive technology", () => {
      renderFact(position({ layout: "barOnly", position: null, value: null }));

      expect(screen.getByText("Interpelacje")).toBeInTheDocument();
      expect(screen.getByText("brak danych")).toBeInTheDocument();
    });
  });

  describe("given kind position", () => {
    it("renders the marker, the median tick and the range band", () => {
      renderFact(position());

      expect(screen.getByText("117")).toBeInTheDocument();
      expect(screen.getByTestId("position-bar-marker")).toHaveStyle({
        left: "80%",
      });
      expect(screen.getByTestId("position-bar-median")).toHaveStyle({
        left: "50%",
      });
      expect(screen.getByTestId("position-bar-band")).toBeInTheDocument();
    });

 feature/fact-63

    it("renders a text value as given", () => {
      renderFact(position({ value: "117 zł" } as Partial<FactProps>));

      expect(screen.getByText("117 zł")).toBeInTheDocument();
    });

 main
    it("omits the band when typicalRange is missing", () => {
      renderFact(position({ typicalRange: undefined } as Partial<FactProps>));

      expect(screen.queryByTestId("position-bar-band")).not.toBeInTheDocument();
      expect(screen.getByTestId("position-bar-marker")).toBeInTheDocument();
      expect(screen.getByTestId("position-bar-median")).toBeInTheDocument();
    });

    it('renders "brak danych" and no marker when position is null', () => {
      renderFact(
        position({ position: null, value: null } as Partial<FactProps>),
      );

      expect(screen.getByText("brak danych")).toBeInTheDocument();
      expect(
        screen.queryByTestId("position-bar-marker"),
      ).not.toBeInTheDocument();
      expect(screen.queryByText(/mediany/)).not.toBeInTheDocument();
    });

    it("renders 0 with the marker at the start of the scale", () => {
      renderFact(position({ value: 0, position: 0 } as Partial<FactProps>));

      expect(screen.getByText("0")).toBeInTheDocument();
      expect(screen.getByTestId("position-bar-marker")).toHaveStyle({
        left: "0%",
      });
    });

    it("clamps a position outside 0-100 for drawing only", () => {
      renderFact(position({ value: 500, position: 140 } as Partial<FactProps>));

      expect(screen.getByText("500")).toBeInTheDocument();
      expect(screen.getByTestId("position-bar-marker")).toHaveStyle({
        left: "100%",
      });
    });

    it.each([
      [80, "powyżej mediany"],
      [20, "poniżej mediany"],
      [50, "na poziomie mediany"],
    ])("describes position %i relative to the median in text", (markerPosition, text) => {
      renderFact(position({ position: markerPosition } as Partial<FactProps>));

      expect(screen.getByText(text)).toHaveClass("sr-only");
    });
  });

  describe("given size", () => {
    it("renders the normal bar by default", () => {
      renderFact(fill());

      expect(screen.getByTestId("fact-track")).toHaveClass("h-1.5");
    });

    it("renders the big bar when size is big", () => {
      renderFact(fill({ size: "big" }));

      expect(screen.getByTestId("fact-track")).toHaveClass("h-3");
    });

    it("renders the big position bar when size is big", () => {
      renderFact(position({ size: "big", layout: "barOnly" }));

      expect(screen.getByTestId("position-bar-median")).toHaveClass("h-7");
    });
  });

  describe("given a very long label", () => {
    const longLabel = "Bardzo długa nazwa miary ".repeat(10).trim();

    it("keeps the full label in the DOM and wraps it when stacked", () => {
      renderFact(fill({ label: longLabel }));

      expect(screen.getByText(longLabel)).toHaveClass("wrap-break-word");
    });

    it("keeps the full label in the DOM and truncates it when inline", () => {
      renderFact(fill({ label: longLabel, layout: "inline" }));

      expect(screen.getByText(longLabel)).toHaveClass("truncate");
    });
  });
});
