import { render, screen } from "@testing-library/react";
import type { AppearanceKindName } from "../AppearanceKind/AppearanceKind.types";
import { AppearanceKindIcon } from "./AppearanceKindIcon";
import { APPEARANCE_KIND_ICON_TEST_ID } from "./AppearanceKindIcon.constants";

const KINDS: AppearanceKindName[] = [
  "debate",
  "statement",
  "question",
  "procedural",
];

describe("<AppearanceKindIcon />", () => {
  describe("given each kind", () => {
    it("renders a different icon for each kind", () => {
      const icons = KINDS.map((kind) => {
        const { unmount } = render(<AppearanceKindIcon kind={kind} />);
        const markup = screen.getByTestId(
          APPEARANCE_KIND_ICON_TEST_ID,
        ).outerHTML;
        unmount();
        return markup;
      });

      expect(new Set(icons).size).toBe(KINDS.length);
    });

    it.each(KINDS)("hides the %s icon from assistive tech", (kind) => {
      render(<AppearanceKindIcon kind={kind} />);

      expect(screen.getByTestId(APPEARANCE_KIND_ICON_TEST_ID)).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("given an unknown kind", () => {
    it.each(["unknown", "toString"])("renders nothing for %s", (kind) => {
      const { container } = render(
        <AppearanceKindIcon kind={kind as AppearanceKindName} />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
