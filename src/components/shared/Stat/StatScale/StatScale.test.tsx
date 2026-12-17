import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { StatScale } from "./StatScale";
import type { StatScaleProps } from "./StatScale.types";

const renderScale = (props: StatScaleProps) =>
  render(
    <I18nProvider i18n={i18n}>
      <StatScale {...props} />
    </I18nProvider>,
  );

describe("<StatScale />", () => {
  describe("given a position, median and typical range", () => {
    it("draws the marker, the median tick and the band", () => {
      renderScale({
        position: 70,
        medianPosition: 50,
        typicalRange: { from: 66, to: 33 },
      });

      expect(screen.getByTestId("position-bar-marker")).toHaveStyle({
        left: "70%",
      });
      expect(screen.getByTestId("position-bar-band")).toHaveStyle({
        left: "33%",
        width: "33%",
      });
    });
  });

  describe.each([
    [70, "powyżej mediany"],
    [30, "poniżej mediany"],
    [50, "na poziomie mediany"],
  ])("given position %i against median 50", (position, sentence) => {
    it(`says ${sentence}`, () => {
      renderScale({ position, medianPosition: 50 });

      expect(screen.getByText(sentence)).toHaveClass("sr-only");
    });
  });

  describe("given an out-of-range position", () => {
    it("clamps it for drawing", () => {
      renderScale({ position: 140, medianPosition: 50 });

      expect(screen.getByTestId("position-bar-marker")).toHaveStyle({
        left: "100%",
      });
    });
  });

  describe("given a null position", () => {
    it("draws no marker, no sentence and no tooltip", () => {
      renderScale({ position: null, medianPosition: 50, tooltip: "85" });

      expect(
        screen.queryByTestId("position-bar-marker"),
      ).not.toBeInTheDocument();
      expect(screen.queryByText(/mediany/)).not.toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });

  describe("given a tooltip", () => {
    it("exposes it as the name of the scale", () => {
      renderScale({
        position: 40,
        medianPosition: 50,
        tooltip: "85 interpelacji, mediana 120",
      });

      expect(
        screen.getByRole("img", { name: "85 interpelacji, mediana 120" }),
      ).toBeInTheDocument();
    });
  });
});
