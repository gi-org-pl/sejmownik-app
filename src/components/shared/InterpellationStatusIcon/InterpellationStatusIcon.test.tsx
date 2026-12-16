import { render, screen } from "@testing-library/react";
import { InterpellationStatusIcon } from "./InterpellationStatusIcon";
import { INTERPELLATION_STATUS_ICON_TEST_ID } from "./InterpellationStatusIcon.constants";
import type { InterpellationStatusName } from "./InterpellationStatusIcon.types";

const STATUSES: InterpellationStatusName[] = [
  "positive",
  "partial",
  "negative",
  "pending",
  "overdue",
];

describe("<InterpellationStatusIcon />", () => {
  describe("given each status", () => {
    it("renders a different icon for each status", () => {
      const icons = STATUSES.map((status) => {
        const { unmount } = render(
          <InterpellationStatusIcon status={status} />,
        );
        const markup = screen.getByTestId(
          INTERPELLATION_STATUS_ICON_TEST_ID,
        ).outerHTML;
        unmount();
        return markup;
      });

      expect(new Set(icons).size).toBe(STATUSES.length);
    });

    it.each(STATUSES)("hides the %s icon from assistive tech", (status) => {
      render(<InterpellationStatusIcon status={status} />);

      expect(
        screen.getByTestId(INTERPELLATION_STATUS_ICON_TEST_ID),
      ).toHaveAttribute("aria-hidden", "true");
    });
  });

  describe("given a status drawn as a vote icon", () => {
    it.each<[InterpellationStatusName, string]>([
      ["positive", "vote-icon-check"],
      ["partial", "vote-icon-wave"],
      ["negative", "vote-icon-cross"],
      ["pending", "vote-icon-minus"],
    ])("renders the vote icon for %s", (status, glyphTestId) => {
      render(<InterpellationStatusIcon status={status} />);

      expect(screen.getByTestId(glyphTestId)).toBeInTheDocument();
    });
  });

  describe("given the overdue status", () => {
    it("renders a red outlined minus, not a vote icon", () => {
      render(<InterpellationStatusIcon status="overdue" />);

      const icon = screen.getByTestId(INTERPELLATION_STATUS_ICON_TEST_ID);

      expect(screen.queryByTestId("vote-icon")).not.toBeInTheDocument();
      expect(icon.querySelector(".border-gi-red")).toBeInTheDocument();
      expect(icon.querySelector(".text-gi-red")).toBeInTheDocument();
    });
  });

  describe("given an unknown status", () => {
    it.each(["unknown", "toString"])("renders nothing for %s", (status) => {
      const { container } = render(
        <InterpellationStatusIcon
          status={status as InterpellationStatusName}
        />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
