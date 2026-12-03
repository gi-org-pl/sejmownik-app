import { render, screen } from "@testing-library/react";
import { PositionBar } from "./PositionBar";

const TYPICAL_RANGE = { from: 33, to: 66 };

describe("<PositionBar />", () => {
  describe("given position, median and range", () => {
    it("renders marker, tick and band", () => {
      render(
        <PositionBar
          position={40}
          medianPosition={50}
          typicalRange={TYPICAL_RANGE}
        />,
      );

      expect(screen.getByTestId("position-bar-marker")).toHaveStyle({
        left: "40%",
      });
      expect(screen.getByTestId("position-bar-median")).toHaveStyle({
        left: "50%",
      });
      expect(screen.getByTestId("position-bar-band")).toHaveStyle({
        left: "33%",
        width: "33%",
      });
    });

    it("hides the whole bar from assistive technology", () => {
      const { container } = render(
        <PositionBar position={40} medianPosition={50} />,
      );

      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("given no position", () => {
    it("renders the track without a marker", () => {
      render(
        <PositionBar
          position={null}
          medianPosition={50}
          typicalRange={TYPICAL_RANGE}
        />,
      );

      expect(
        screen.queryByTestId("position-bar-marker"),
      ).not.toBeInTheDocument();
      expect(screen.getByTestId("position-bar-median")).toBeInTheDocument();
      expect(screen.getByTestId("position-bar-band")).toBeInTheDocument();
    });
  });

  describe("given no typical range", () => {
    it("renders no band but keeps the marker and the tick", () => {
      render(<PositionBar position={40} medianPosition={50} />);

      expect(screen.queryByTestId("position-bar-band")).not.toBeInTheDocument();
      expect(screen.getByTestId("position-bar-marker")).toBeInTheDocument();
      expect(screen.getByTestId("position-bar-median")).toBeInTheDocument();
    });
  });

  describe("given a position at the start or at the end", () => {
    it.each([0, 100])("keeps the marker inside the scale at %i", (position) => {
      render(<PositionBar position={position} medianPosition={50} />);

      const marker = screen.getByTestId("position-bar-marker");

      expect(marker).toHaveStyle({ left: `${position}%` });
      expect(marker.parentElement).toHaveClass("inset-x-2");
    });
  });

  describe("given a size", () => {
    it("renders the normal bar by default", () => {
      render(<PositionBar position={40} medianPosition={50} />);

      expect(screen.getByTestId("position-bar-median")).toHaveClass("h-5");
      expect(screen.getByTestId("position-bar-marker")).toHaveClass("size-4");
    });

    it("draws a 2px tick and a 2px marker border in the normal bar", () => {
      render(<PositionBar position={40} medianPosition={50} />);

      expect(screen.getByTestId("position-bar-median")).toHaveClass("w-[2px]");
      expect(screen.getByTestId("position-bar-marker")).toHaveClass("border-2");
    });

    it("renders the big bar when size is big", () => {
      render(
        <PositionBar
          position={40}
          medianPosition={50}
          typicalRange={TYPICAL_RANGE}
          size="big"
        />,
      );

      expect(screen.getByTestId("position-bar-band")).toHaveClass("h-3");
      expect(screen.getByTestId("position-bar-median")).toHaveClass("h-7");
      expect(screen.getByTestId("position-bar-marker")).toHaveClass("size-5.5");
    });

    it("draws a 2px tick and a 3px marker border in the big bar", () => {
      render(<PositionBar position={40} medianPosition={50} size="big" />);

      expect(screen.getByTestId("position-bar-median")).toHaveClass("w-[2px]");
      expect(screen.getByTestId("position-bar-marker")).toHaveClass("border-3");
    });
  });
});
