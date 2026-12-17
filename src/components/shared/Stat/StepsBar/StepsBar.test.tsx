import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";
import { STEPS_BAR_TEST_IDS as IDS, StepsBar } from "./StepsBar";
import type { StepsBarProps } from "./StepsBar.types";

const renderSteps = (props: StepsBarProps) =>
  render(
    <I18nProvider i18n={i18n}>
      <StepsBar {...props} />
    </I18nProvider>,
  );

const getActiveCount = () =>
  screen
    .getAllByTestId(IDS.step)
    .filter((step) => step.classList.contains("bg-gi-primary")).length;

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("<StepsBar />", () => {
  describe("given level 4", () => {
    it("renders six steps with the first four active", () => {
      renderSteps({ level: 4 });

      const steps = screen.getAllByTestId(IDS.step);

      expect(steps).toHaveLength(6);
      expect(getActiveCount()).toBe(4);
      expect(steps[3]).toHaveClass("bg-gi-primary");
      expect(steps[4]).toHaveClass("bg-gi-dark-ash");
    });

    it("rises from the first step to the last", () => {
      renderSteps({ level: 4 });

      const steps = screen.getAllByTestId(IDS.step);

      expect(steps[0].parentElement).toHaveClass("h-3");
      expect(steps[5].parentElement).toHaveClass("h-16");
    });

    it("states the level in a visually hidden sentence", () => {
      renderSteps({ level: 4 });

      expect(screen.getByText("poziom 4 z 6")).toHaveClass("sr-only");
    });
  });

  describe.each([
    [-2, 0],
    [9, 6],
    [2.6, 3],
  ])("given level %s", (level, active) => {
    it(`draws ${active} active steps`, () => {
      renderSteps({ level });

      expect(getActiveCount()).toBe(active);
    });
  });

  describe("given level null", () => {
    it("mutes all steps and states no level", () => {
      renderSteps({ level: null, tooltips: ["a", "b"] });

      expect(getActiveCount()).toBe(0);
      expect(screen.queryByText(/poziom/)).not.toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });

  describe("given tooltips for fewer than six steps", () => {
    it("makes only the steps with a text focusable", () => {
      renderSteps({
        level: 4,
        tooltips: ["2021: 92%", "2022: 94%"],
      });

      const triggers = screen.getAllByRole("img");

      expect(triggers).toHaveLength(2);
      expect(triggers[0]).toHaveAccessibleName("2021: 92%");
      expect(triggers[1]).toHaveAttribute("tabindex", "0");
    });
  });

  describe("when a step with a tooltip is hovered", () => {
    it("shows its text", async () => {
      renderSteps({ level: 4, tooltips: ["2021: 92%"] });

      fireEvent.pointerMove(screen.getByRole("img", { name: "2021: 92%" }), {
        pointerType: "mouse",
      });

      expect(await screen.findByRole("tooltip")).toHaveTextContent("2021: 92%");
    });
  });
});
