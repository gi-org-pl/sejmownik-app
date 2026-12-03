import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { StepsBar } from "./StepsBar";

const renderSteps = (level: number | null) =>
  render(
    <I18nProvider i18n={i18n}>
      <StepsBar level={level} />
    </I18nProvider>,
  );

const getActiveCount = () =>
  screen
    .getAllByTestId("steps-bar-step")
    .filter((step) => step.classList.contains("bg-gi-primary")).length;

describe("<StepsBar />", () => {
  describe("given level 4", () => {
    it("renders six steps with the first four active", () => {
      renderSteps(4);

      const steps = screen.getAllByTestId("steps-bar-step");

      expect(steps).toHaveLength(6);
      expect(getActiveCount()).toBe(4);
      expect(steps[3]).toHaveClass("bg-gi-primary");
      expect(steps[4]).toHaveClass("bg-gi-dark-ash");
    });

    it("rises from the first step to the last", () => {
      renderSteps(4);

      const steps = screen.getAllByTestId("steps-bar-step");

      expect(steps[0]).toHaveClass("h-2");
      expect(steps[5]).toHaveClass("h-19.5");
    });

    it("states the level in a visually hidden sentence", () => {
      renderSteps(4);

      expect(screen.getByText("poziom 4 z 6")).toHaveClass("sr-only");
    });

    it("hides the steps from assistive technology", () => {
      renderSteps(4);

      expect(
        screen.getAllByTestId("steps-bar-step")[0].parentElement,
      ).toHaveAttribute("aria-hidden", "true");
    });
  });

  describe("given level 0", () => {
    it("renders six muted steps and says level 0", () => {
      renderSteps(0);

      expect(getActiveCount()).toBe(0);
      expect(screen.getByText("poziom 0 z 6")).toBeInTheDocument();
    });
  });

  describe("given level 6", () => {
    it("renders six active steps", () => {
      renderSteps(6);

      expect(getActiveCount()).toBe(6);
    });
  });

  describe("given a level outside 0-6", () => {
    it.each([
      [9, 6],
      [-2, 0],
    ])("clamps level %i to %i steps", (level, expected) => {
      renderSteps(level);

      expect(getActiveCount()).toBe(expected);
      expect(screen.getByText(`poziom ${expected} z 6`)).toBeInTheDocument();
    });
  });

  describe("given a level that is not an integer", () => {
    it("rounds 3.6 to 4 steps", () => {
      renderSteps(3.6);

      expect(getActiveCount()).toBe(4);
    });
  });

  describe("given no level", () => {
    it("renders six muted steps and no sentence", () => {
      renderSteps(null);

      expect(screen.getAllByTestId("steps-bar-step")).toHaveLength(6);
      expect(getActiveCount()).toBe(0);
      expect(screen.queryByText(/poziom/)).not.toBeInTheDocument();
    });
  });
});
