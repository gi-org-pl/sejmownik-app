import { render, screen } from "@testing-library/react";
import { STAT_FILL_TEST_IDS as IDS, StatFill } from "./StatFill";

describe("<StatFill />", () => {
  describe("given a percent", () => {
    it("fills the track to it", () => {
      render(<StatFill percent={20} />);

      expect(screen.getByTestId(IDS.fill)).toHaveStyle({ width: "20%" });
    });
  });

  describe("given a percent out of range", () => {
    it("clamps it for drawing", () => {
      render(<StatFill percent={-5} />);

      expect(screen.getByTestId(IDS.fill)).toHaveStyle({ width: "0%" });
    });
  });

  describe("given null", () => {
    it("draws the empty track without tooltip", () => {
      render(<StatFill percent={null} tooltip="80%" />);

      expect(screen.getByTestId(IDS.track)).toBeInTheDocument();
      expect(screen.queryByTestId(IDS.fill)).not.toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });

  describe("given a tooltip", () => {
    it("exposes the text as the name of the graphic", () => {
      render(<StatFill percent={80} tooltip="80% obecności" />);

      expect(
        screen.getByRole("img", { name: "80% obecności" }),
      ).toBeInTheDocument();
    });
  });

  describe("given no tooltip", () => {
    it("hides the graphic from assistive technology", () => {
      render(<StatFill percent={80} />);

      expect(screen.getByTestId(IDS.track).parentElement).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });
});
