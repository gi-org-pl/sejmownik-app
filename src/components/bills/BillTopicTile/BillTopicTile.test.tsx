import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { BillTopicTile } from "./BillTopicTile";
import { BILL_TOPIC_TILE_TEST_IDS as IDS } from "./BillTopicTile.constants";
import type { BillTopicTileProps } from "./BillTopicTile.types";

const HREF = "/ustawy?temat=podatki-i-finanse";

const TOPIC: BillTopicTileProps = {
  topic: "Podatki i finanse",
  billsCount: 128,
  icon: <svg data-testid="topic-icon" />,
  href: HREF,
};

const renderTile = (props: Partial<BillTopicTileProps> = {}) => {
  const router = createMemoryRouter(
    [{ path: "/", element: <BillTopicTile {...TOPIC} {...props} /> }],
    { initialEntries: ["/"] },
  );

  return render(
    <I18nProvider i18n={i18n}>
      <RouterProvider router={router} />
    </I18nProvider>,
  );
};

describe("<BillTopicTile />", () => {
  describe("given a topic with a count", () => {
    it("renders topic, icon and plural count", () => {
      renderTile();

      expect(screen.getByText("Podatki i finanse")).toBeInTheDocument();
      expect(screen.getByText("128 ustaw")).toBeInTheDocument();
      expect(screen.getByTestId(IDS.icon)).toContainElement(
        screen.getByTestId("topic-icon"),
      );
      expect(screen.getByTestId(IDS.icon)).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("is one link with topic and count in its name", () => {
      renderTile();

      expect(screen.getAllByRole("link")).toHaveLength(1);
      expect(screen.getByRole("link")).toHaveAttribute("href", HREF);
      expect(screen.getByRole("link")).toHaveAccessibleName(
        "Podatki i finanse, 128 ustaw",
      );
    });

    it.each([
      [1, "1 ustawa"],
      [3, "3 ustawy"],
      [5, "5 ustaw"],
      [22, "22 ustawy"],
    ])("given %i renders %s", (billsCount, expected) => {
      renderTile({ billsCount });

      expect(screen.getByText(expected)).toBeInTheDocument();
    });
  });

  describe("given null count", () => {
    it("omits the count", () => {
      renderTile({ billsCount: null });

      expect(screen.queryByText(/ustaw/)).not.toBeInTheDocument();
      expect(screen.getByRole("link")).toHaveAccessibleName(
        "Podatki i finanse",
      );
    });
  });

  describe("given zero", () => {
    it('renders "0 ustaw"', () => {
      renderTile({ billsCount: 0 });

      expect(screen.getByText("0 ustaw")).toBeInTheDocument();
      expect(screen.getByRole("link")).toHaveAccessibleName(
        "Podatki i finanse, 0 ustaw",
      );
    });
  });
});
