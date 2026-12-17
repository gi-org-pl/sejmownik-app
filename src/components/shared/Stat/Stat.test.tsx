import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { STAT_TEST_IDS as IDS, Stat } from "./Stat";
import type { StatProps } from "./Stat.types";
import { STAT_FILL_TEST_IDS as FILL_IDS } from "./StatFill/StatFill";
import { STEPS_BAR_TEST_IDS as STEP_IDS } from "./StepsBar/StepsBar";

const LABEL = "Udział w głosowaniach";
const VALUE = "97,8%";
const DESCRIPTION = "4 812 z 4 920 głosowań";

const POSITION = {
  type: "position",
  position: 40,
  medianPosition: 50,
  typicalRange: { from: 33, to: 66 },
} as const;

const renderStat = (props: StatProps) =>
  render(
    <I18nProvider i18n={i18n}>
      <Stat {...props} />
    </I18nProvider>,
  );

describe("<Stat />", () => {
  describe("given label and value only", () => {
    it("renders label and value as a pair without caption", () => {
      renderStat({ label: LABEL, value: VALUE });

      expect(screen.getByRole("term")).toHaveTextContent(LABEL);
      expect(screen.getByRole("definition")).toHaveTextContent(VALUE);
      expect(screen.queryByTestId(IDS.caption)).not.toBeInTheDocument();
      expect(screen.queryByTestId(FILL_IDS.track)).not.toBeInTheDocument();
      expect(screen.queryByTestId(STEP_IDS.step)).not.toBeInTheDocument();
    });

    it("renders the light look by default", () => {
      renderStat({ label: LABEL, value: VALUE });

      expect(screen.getByTestId(IDS.root)).toHaveClass(
        "bg-white",
        "border-gi-primary/20",
      );
    });
  });

  describe("given a description", () => {
    it("renders the caption under the value", () => {
      renderStat({ label: LABEL, value: VALUE, description: DESCRIPTION });

      const caption = screen.getByTestId(IDS.caption);

      expect(caption).toHaveTextContent(DESCRIPTION);
      expect(
        screen.getByText(VALUE).compareDocumentPosition(caption) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });
  });

  describe("given tone dark", () => {
    it("renders the dark look", () => {
      renderStat({ label: LABEL, value: VALUE, tone: "dark" });

      expect(screen.getByTestId(IDS.root)).toHaveClass("bg-gi-primary");
      expect(screen.getByTestId(IDS.root)).not.toHaveClass("bg-white");
      expect(screen.getByRole("term").parentElement).toHaveClass("text-white");
    });
  });

  describe("given graphic position", () => {
    it("renders the scale with marker and median", () => {
      renderStat({ label: LABEL, value: VALUE, graphic: POSITION });

      expect(screen.getByTestId("position-bar-marker")).toHaveStyle({
        left: "40%",
      });
      expect(screen.getByTestId("position-bar-median")).toHaveStyle({
        left: "50%",
      });
      expect(screen.getByText("poniżej mediany")).toHaveClass("sr-only");
    });
  });

  describe("given graphic fill", () => {
    it("fills the bar to percent", () => {
      renderStat({
        label: LABEL,
        value: VALUE,
        graphic: { type: "fill", percent: 80 },
      });

      expect(screen.getByTestId(FILL_IDS.fill)).toHaveStyle({ width: "80%" });
    });
  });

  describe("given out-of-range percent", () => {
    it("clamps for drawing only", () => {
      renderStat({
        label: LABEL,
        value: "140%",
        graphic: { type: "fill", percent: 140 },
      });

      expect(screen.getByTestId(FILL_IDS.fill)).toHaveStyle({ width: "100%" });
      expect(screen.getByRole("definition")).toHaveTextContent("140%");
    });
  });

  describe("given graphic steps with level 4", () => {
    it("renders six steps with the first four active", () => {
      renderStat({
        label: LABEL,
        value: VALUE,
        graphic: { type: "steps", level: 4 },
      });

      const steps = screen.getAllByTestId(STEP_IDS.step);

      expect(steps).toHaveLength(6);
      expect(steps[3]).toHaveClass("bg-gi-primary");
      expect(steps[4]).toHaveClass("bg-gi-dark-ash");
    });

    it("passes the step tooltips on", () => {
      renderStat({
        label: LABEL,
        value: VALUE,
        graphic: {
          type: "steps",
          level: 4,
          tooltips: ["2024: 96,1% głosowań"],
        },
      });

      expect(
        screen.getByRole("img", { name: "2024: 96,1% głosowań" }),
      ).toBeInTheDocument();
    });
  });

  describe("given variant tile", () => {
    it("renders value and caption without label", () => {
      renderStat({ variant: "tile", value: "412", caption: "ustaw" });

      expect(screen.getByText("412")).toBeInTheDocument();
      expect(screen.getByTestId(IDS.caption)).toHaveTextContent("ustaw");
      expect(screen.queryByRole("term")).not.toBeInTheDocument();
      expect(screen.getByTestId(IDS.root)).toHaveClass("bg-white");
    });

    it("renders brak danych for a null value", () => {
      renderStat({ variant: "tile", value: null, caption: "ustaw" });

      expect(screen.getByText("brak danych")).toBeInTheDocument();
    });
  });

  describe("given variant tile without caption", () => {
    it.each([
      ["no caption", undefined],
      ["an empty caption", ""],
    ])("renders only the value for %s", (_, caption) => {
      renderStat({ variant: "tile", value: "412", caption });

      expect(screen.getByText("412")).toBeInTheDocument();
      expect(screen.queryByTestId(IDS.caption)).not.toBeInTheDocument();
    });
  });

  describe("given variant tile and tone dark", () => {
    it("renders the dark tile with white value and caption", () => {
      renderStat({
        variant: "tile",
        value: "412",
        caption: "ustaw",
        tone: "dark",
      });

      expect(screen.getByTestId(IDS.root)).toHaveClass("bg-gi-primary");
      expect(screen.getByTestId(IDS.root)).not.toHaveClass("bg-white");
      expect(screen.getByText("412")).toHaveClass("text-white");
      expect(screen.getByTestId(IDS.caption)).toHaveClass("text-white");
      expect(screen.getByTestId(IDS.caption)).not.toHaveClass(
        "text-gi-dark-gray",
      );
    });
  });

  describe("given loading", () => {
    it("renders the skeleton with aria-busy and no texts", () => {
      renderStat({ label: LABEL, value: VALUE, loading: true });

      expect(screen.getByTestId(IDS.skeleton)).toHaveAttribute(
        "aria-busy",
        "true",
      );
      expect(screen.queryByText(LABEL)).not.toBeInTheDocument();
      expect(screen.queryByText(VALUE)).not.toBeInTheDocument();
    });

    it("renders the skeleton for a tile too", () => {
      renderStat({
        variant: "tile",
        value: "412",
        caption: "ustaw",
        loading: true,
      });

      expect(screen.getByTestId(IDS.skeleton)).toBeInTheDocument();
      expect(screen.queryByText("412")).not.toBeInTheDocument();
    });
  });

  describe("given loading and tone dark", () => {
    it.each([
      ["default", { label: LABEL, value: VALUE }],
      ["tile", { variant: "tile" as const, value: VALUE }],
    ])("renders the dark skeleton for %s", (_, props) => {
      renderStat({ ...props, tone: "dark", loading: true });

      const skeleton = screen.getByTestId(IDS.skeleton);

      expect(skeleton).toHaveClass("bg-gi-primary");
      expect(skeleton).not.toHaveClass("bg-white");
      for (const pill of screen.getAllByTestId(IDS.skeletonPill)) {
        expect(pill).toHaveClass("bg-white/20");
        expect(pill).not.toHaveClass("bg-gi-ash");
      }
    });
  });

  describe("given a null value", () => {
    it("renders brak danych, never 0", () => {
      renderStat({ label: LABEL, value: null });

      expect(screen.getByRole("definition")).toHaveTextContent("brak danych");
      expect(screen.queryByText("0")).not.toBeInTheDocument();
    });

    it("draws an empty fill without tooltip", () => {
      renderStat({
        label: LABEL,
        value: null,
        graphic: { type: "fill", percent: 80, tooltip: "80%" },
      });

      expect(screen.getByTestId(FILL_IDS.track)).toBeInTheDocument();
      expect(screen.queryByTestId(FILL_IDS.fill)).not.toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("draws the scale without the marker", () => {
      renderStat({ label: LABEL, value: null, graphic: POSITION });

      expect(screen.getByTestId("position-bar-median")).toBeInTheDocument();
      expect(
        screen.queryByTestId("position-bar-marker"),
      ).not.toBeInTheDocument();
    });

    it("mutes all six steps", () => {
      renderStat({
        label: LABEL,
        value: null,
        graphic: { type: "steps", level: 4 },
      });

      for (const step of screen.getAllByTestId(STEP_IDS.step)) {
        expect(step).toHaveClass("bg-gi-dark-ash");
      }
    });
  });

  describe("given a graphic none", () => {
    it("renders no graphic", () => {
      renderStat({ label: LABEL, value: VALUE, graphic: { type: "none" } });

      expect(screen.queryByTestId(FILL_IDS.track)).not.toBeInTheDocument();
      expect(screen.queryByTestId(STEP_IDS.step)).not.toBeInTheDocument();
    });
  });
});
