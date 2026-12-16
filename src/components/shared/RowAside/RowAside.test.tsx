import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { RowBase } from "../RowBase/RowBase";
import { RowAside } from "./RowAside";
import type { RowAsideProps } from "./RowAside.types";

const TEXT = "Za";
const NOTE = "sprawozdawczyni";
const ICON_TEST_ID = "row-aside-test-icon";
const ICON = <svg data-testid={ICON_TEST_ID} />;
const LONG_TEXT = `${"Sprawozdawczyni komisji nadzwyczajnej ".repeat(4)}${"a".repeat(80)}`;

const renderAside = (props: RowAsideProps) =>
  render(
    <I18nProvider i18n={i18n}>
      <RowAside {...props} />
    </I18nProvider>,
  );

const getRoot = (container: HTMLElement) =>
  container.firstElementChild as HTMLElement;

describe("<RowAside />", () => {
  describe("given variant icon", () => {
    it("renders the hidden icon and the text", () => {
      renderAside({ variant: "icon", icon: ICON, text: TEXT });

      expect(screen.getByTestId(ICON_TEST_ID).parentElement).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.getByText(TEXT)).toHaveClass("font-bold", "text-sm");
    });

    it("places the icon and the text on one line in a fixed width", () => {
      const { container } = renderAside({
        variant: "icon",
        icon: ICON,
        text: TEXT,
      });

      expect(getRoot(container)).toHaveClass(
        "flex",
        "w-45",
        "shrink-0",
        "items-center",
      );
      expect(getRoot(container).textContent).toBe(TEXT);
    });

    it("renders a given note under the text", () => {
      renderAside({ variant: "icon", icon: ICON, text: TEXT, note: NOTE });

      expect(screen.getByText(TEXT).nextElementSibling).toBe(
        screen.getByText(NOTE),
      );
    });
  });

  describe("given variant twoLines", () => {
    it("renders bold text and the note", () => {
      const { container } = renderAside({
        variant: "twoLines",
        text: TEXT,
        note: NOTE,
      });

      expect(screen.getByText(TEXT)).toHaveClass("font-bold", "text-sm");
      expect(screen.getByText(NOTE)).toHaveClass(
        "font-normal",
        "text-gi-dark-gray",
      );
      expect(screen.getByText(TEXT).nextElementSibling).toBe(
        screen.getByText(NOTE),
      );
      expect(getRoot(container)).toHaveClass("w-45", "shrink-0");
    });
  });

  describe("given variant value", () => {
    it("renders the value right-aligned with the note", () => {
      const { container } = renderAside({
        variant: "value",
        text: TEXT,
        note: NOTE,
      });

      expect(getRoot(container)).toHaveClass("items-end", "text-right");
      expect(getRoot(container)).not.toHaveClass("w-45");
      expect(screen.getByText(TEXT)).toHaveClass("font-bold", "text-base");
      expect(screen.getByText(TEXT).nextElementSibling).toBe(
        screen.getByText(NOTE),
      );
    });
  });

  describe("given no note", () => {
    it.each<RowAsideProps>([
      { variant: "icon", icon: ICON, text: TEXT },
      { variant: "twoLines", text: TEXT },
      { variant: "value", text: TEXT },
      { variant: "twoLines", text: TEXT, note: "" },
      { variant: "value", text: TEXT, note: "   " },
    ])("renders only the first line for %j", (props) => {
      const { container } = renderAside(props);

      expect(screen.getByText(TEXT).nextElementSibling).toBeNull();
      expect(container.querySelectorAll("p")).toHaveLength(1);
    });
  });

  describe("given empty text", () => {
    it.each<RowAsideProps>([
      { variant: "icon", icon: ICON, text: "" },
      { variant: "twoLines", text: "   ", note: NOTE },
      { variant: "value", text: "" },
    ])('renders "brak danych" for %j', (props) => {
      renderAside(props);

      expect(screen.getByText("brak danych")).toHaveClass("font-bold");
    });

    it("keeps the note under it", () => {
      renderAside({ variant: "twoLines", text: "", note: NOTE });

      expect(screen.getByText("brak danych").nextElementSibling).toBe(
        screen.getByText(NOTE),
      );
    });
  });

  describe("given a long text", () => {
    it.each<RowAsideProps>([
      { variant: "icon", icon: ICON, text: LONG_TEXT, note: LONG_TEXT },
      { variant: "twoLines", text: LONG_TEXT, note: LONG_TEXT },
    ])("wraps it inside the fixed width for $variant", (props) => {
      const { container } = renderAside(props);

      expect(getRoot(container)).toHaveClass("w-45", "max-w-full");
      for (const line of screen.getAllByText(LONG_TEXT)) {
        expect(line).toHaveClass("wrap-anywhere");
      }
    });
  });

  describe("given it is the end of a RowBase", () => {
    it("renders inside the row after the title", () => {
      render(
        <I18nProvider i18n={i18n}>
          <RowBase
            as="div"
            title="Projekt ustawy o zmianie Kodeksu karnego"
            end={<RowAside variant="twoLines" text={TEXT} note={NOTE} />}
          />
        </I18nProvider>,
      );

      expect(
        screen
          .getByText("Projekt ustawy o zmianie Kodeksu karnego")
          .compareDocumentPosition(screen.getByText(TEXT)),
      ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
      expect(screen.getByText(NOTE)).toBeInTheDocument();
    });
  });

  describe("given any variant", () => {
    it("renders no focusable elements", () => {
      const { container } = renderAside({
        variant: "icon",
        icon: ICON,
        text: TEXT,
        note: NOTE,
      });

      expect(
        container.querySelector("a, button, input, [tabindex]"),
      ).not.toBeInTheDocument();
    });
  });
});
