import { render, screen } from "@testing-library/react";
import { CircleIcon } from "./CircleIcon";

const ICON = "/icons/info.svg";
const TEST_ID = "circle-icon";

describe("<CircleIcon />", () => {
  it("renders a hidden ash circle with the icon as a mask", () => {
    render(<CircleIcon iconUrl={ICON} testId={TEST_ID} />);

    const circle = screen.getByTestId(TEST_ID);
    expect(circle).toHaveAttribute("aria-hidden", "true");
    expect(circle).toHaveClass("bg-gi-ash", "text-gi-light-primary");
    expect(circle.firstElementChild).toHaveStyle({
      maskImage: `url("${ICON}")`,
    });
  });

  describe.each([
    ["link", "forced-colors:bg-[color:LinkText]"],
    ["button", "forced-colors:bg-[color:ButtonText]"],
    ["text", "forced-colors:bg-[color:CanvasText]"],
  ] as const)("given forcedColor %s", (forcedColor, className) => {
    it("uses the matching system colour", () => {
      render(
        <CircleIcon
          iconUrl={ICON}
          forcedColor={forcedColor}
          testId={TEST_ID}
        />,
      );

      expect(screen.getByTestId(TEST_ID).firstElementChild).toHaveClass(
        className,
      );
    });
  });

  describe("given no forcedColor", () => {
    it("uses the text colour", () => {
      render(<CircleIcon iconUrl={ICON} testId={TEST_ID} />);

      expect(screen.getByTestId(TEST_ID).firstElementChild).toHaveClass(
        "forced-colors:bg-[color:CanvasText]",
      );
    });
  });
});
