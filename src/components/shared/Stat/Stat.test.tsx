import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { Stat } from "./Stat";
import type { StatProps } from "./Stat.types";

const LABEL = "Uchwalone ustawy";
const VALUE = "412 zł";
const DESCRIPTION = "Pozycja na tle innych posłów";

const renderStat = (props: StatProps) =>
  render(
    <I18nProvider i18n={i18n}>
      <Stat {...props} />
    </I18nProvider>,
  );

describe("<Stat />", () => {
  describe("given a label and a value, no bar", () => {
    it("renders the label and the value as a pair", () => {
      renderStat({ label: LABEL, value: VALUE });

      expect(screen.getByRole("term")).toHaveTextContent(LABEL);
      expect(screen.getByRole("definition")).toHaveTextContent(VALUE);
    });

    it("renders no caption and no graphic", () => {
      renderStat({ label: LABEL, value: VALUE });

      expect(screen.queryByTestId("stat-caption")).not.toBeInTheDocument();
      expect(screen.queryByTestId("fact-track")).not.toBeInTheDocument();
      expect(screen.queryByTestId("steps-bar-step")).not.toBeInTheDocument();
    });
  });

  describe("given a description", () => {
    it("renders the caption under the value", () => {
      renderStat({ label: LABEL, value: VALUE, description: DESCRIPTION });

      const caption = screen.getByTestId("stat-caption");

      expect(caption).toHaveTextContent(DESCRIPTION);
      expect(
        screen.getByText(VALUE).compareDocumentPosition(caption) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });
  });

  describe("given a fill bar", () => {
    it("renders a big Fact fill bar filled to the percent", () => {
      renderStat({
        label: LABEL,
        value: VALUE,
        description: DESCRIPTION,
        bar: { type: "fill", percent: 80 },
      });

      expect(screen.getByTestId("fact-fill")).toHaveStyle({ width: "80%" });
      expect(screen.getByTestId("fact-track")).toHaveClass("h-3");
    });

    it("hides the bar and its text from assistive technology", () => {
      renderStat({
        label: LABEL,
        value: VALUE,
        bar: { type: "fill", percent: 80 },
      });

      const wrapper =
        screen.getByTestId("fact-track").parentElement?.parentElement;

      expect(wrapper).toHaveAttribute("aria-hidden", "true");
    });

    it("clamps a percent above 100 for drawing only", () => {
      renderStat({
        label: LABEL,
        value: VALUE,
        bar: { type: "fill", percent: 140 },
      });

      expect(screen.getByTestId("fact-fill")).toHaveStyle({ width: "100%" });
      expect(screen.getByText(VALUE)).toBeInTheDocument();
    });

    it("draws an empty bar for a null percent but keeps the value", () => {
      renderStat({
        label: LABEL,
        value: VALUE,
        bar: { type: "fill", percent: null },
      });

      expect(screen.getByTestId("fact-fill")).toHaveStyle({ width: "0%" });
      expect(screen.getByText(VALUE)).toBeInTheDocument();
    });
  });

  describe("given a position bar", () => {
    const bar = {
      type: "position",
      position: 80,
      medianPosition: 50,
      typicalRange: { from: 33, to: 66 },
    } as const;

    it("renders a big Fact position bar with marker, tick and band", () => {
      renderStat({ label: LABEL, value: VALUE, description: DESCRIPTION, bar });

      expect(screen.getByTestId("position-bar-marker")).toHaveStyle({
        left: "80%",
      });
      expect(screen.getByTestId("position-bar-median")).toHaveClass("h-7");
      expect(screen.getByTestId("position-bar-band")).toBeInTheDocument();
    });

    it("states where the value sits relative to the median in text", () => {
      renderStat({ label: LABEL, value: VALUE, bar });

      expect(screen.getByText("powyżej mediany")).toHaveClass("sr-only");
    });

    it("says nothing about the median when there is no position", () => {
      renderStat({
        label: LABEL,
        value: VALUE,
        bar: { ...bar, position: null },
      });

      expect(screen.queryByText(/mediany/)).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("position-bar-marker"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a steps bar with level 4", () => {
    it("renders six steps with the first four active", () => {
      renderStat({
        label: LABEL,
        value: VALUE,
        bar: { type: "steps", level: 4 },
      });

      const steps = screen.getAllByTestId("steps-bar-step");

      expect(steps).toHaveLength(6);
      expect(
        steps.filter((step) => step.classList.contains("bg-gi-primary")),
      ).toHaveLength(4);
    });

    it("exposes the level as text", () => {
      renderStat({
        label: LABEL,
        value: VALUE,
        bar: { type: "steps", level: 4 },
      });

      expect(screen.getByText("poziom 4 z 6")).toBeInTheDocument();
    });

    it("clamps a level above 6 for drawing only", () => {
      renderStat({
        label: LABEL,
        value: VALUE,
        bar: { type: "steps", level: 9 },
      });

      const steps = screen.getAllByTestId("steps-bar-step");

      expect(
        steps.every((step) => step.classList.contains("bg-gi-primary")),
      ).toBe(true);
    });
  });

  describe("given the tile variant", () => {
    it("renders the value and the caption, no label", () => {
      renderStat({
        variant: "tile",
        value: "412",
        caption: "ustaw uchwalonych",
      });

      expect(screen.getByText("412")).toBeInTheDocument();
      expect(screen.getByTestId("stat-caption")).toHaveTextContent(
        "ustaw uchwalonych",
      );
      expect(screen.queryByRole("term")).not.toBeInTheDocument();
    });

    it('renders "brak danych" for a null value', () => {
      renderStat({
        variant: "tile",
        value: null,
        caption: "ustaw uchwalonych",
      });

      expect(screen.getByText("brak danych")).toBeInTheDocument();
      expect(screen.queryByText("0")).not.toBeInTheDocument();
    });
  });

  describe("given a null value", () => {
    it('renders "brak danych" in place of the value, never 0', () => {
      renderStat({ label: LABEL, value: null });

      expect(screen.getByRole("definition")).toHaveTextContent("brak danych");
      expect(screen.queryByText("0")).not.toBeInTheDocument();
    });

    it("draws an empty fill bar", () => {
      renderStat({
        label: LABEL,
        value: null,
        bar: { type: "fill", percent: 80 },
      });

      expect(screen.getByTestId("fact-fill")).toHaveStyle({ width: "0%" });
      expect(screen.getByText("brak danych")).toBeInTheDocument();
    });

    it("draws a position bar without a marker", () => {
      renderStat({
        label: LABEL,
        value: null,
        bar: { type: "position", position: 80, medianPosition: 50 },
      });

      expect(
        screen.queryByTestId("position-bar-marker"),
      ).not.toBeInTheDocument();
      expect(screen.getByTestId("position-bar-median")).toBeInTheDocument();
    });

    it("draws steps at level 0 without a level sentence", () => {
      renderStat({
        label: LABEL,
        value: null,
        bar: { type: "steps", level: 4 },
      });

      const steps = screen.getAllByTestId("steps-bar-step");

      expect(
        steps.some((step) => step.classList.contains("bg-gi-primary")),
      ).toBe(false);
      expect(screen.queryByText(/poziom/)).not.toBeInTheDocument();
    });
  });

  describe("given a long value, label and description", () => {
    const longText = "Bardzo długi tekst bez żadnego skracania "
      .repeat(6)
      .trim();

    it("keeps the whole value and wraps it", () => {
      renderStat({ label: LABEL, value: longText });

      expect(screen.getByRole("definition")).toHaveTextContent(longText);
      expect(screen.getByRole("definition")).toHaveClass("wrap-break-word");
      expect(screen.getByRole("definition")).not.toHaveClass("truncate");
    });

    it("wraps a long label and a long description", () => {
      renderStat({ label: longText, value: VALUE, description: longText });

      expect(screen.getByRole("term")).toHaveClass("wrap-break-word");
      expect(screen.getByTestId("stat-caption")).toHaveClass("wrap-break-word");
    });
  });
});
