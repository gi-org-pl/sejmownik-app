import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { RowBase } from "../RowBase/RowBase";
import { RowAside } from "./RowAside";
import type { RowAsideProps } from "./RowAside.types";

const TEXT = "Za";
const NOTE = "sprawozdawczyni";
const ROW_TITLE = "Projekt ustawy o zmianie Kodeksu karnego";
const ICON_TEST_ID = "row-aside-test-icon";
const ICON = <svg data-testid={ICON_TEST_ID} />;
const LONG_TEXT = `${"Sprawozdawczyni komisji nadzwyczajnej ".repeat(4)}${"a".repeat(80)}`;

const renderAside = (props: RowAsideProps) =>
  render(
    <I18nProvider i18n={i18n}>
      <RowAside {...props} />
    </I18nProvider>,
  );

const renderInRow = (props: RowAsideProps) =>
  render(
    <I18nProvider i18n={i18n}>
      <RowBase as="div" title={ROW_TITLE} end={<RowAside {...props} />} />
    </I18nProvider>,
  );

describe("<RowAside />", () => {
  describe("given variant icon", () => {
    it("renders the hidden icon and the text", () => {
      const { container } = renderAside({
        variant: "icon",
        icon: ICON,
        text: TEXT,
      });

      expect(screen.getByTestId(ICON_TEST_ID).parentElement).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(container).toHaveTextContent(/^Za$/);
    });

    it("lays the icon and the text out on one line in a fixed width", () => {
      const { container } = renderAside({
        variant: "icon",
        icon: ICON,
        text: TEXT,
      });

      expect(container.firstElementChild).toHaveClass(
        "w-45",
        "shrink-0",
        "items-center",
      );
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

      expect(screen.getByText(TEXT)).toHaveClass("font-bold");
      expect(screen.getByText(NOTE)).toHaveClass("font-normal");
      expect(screen.getByText(TEXT).nextElementSibling).toBe(
        screen.getByText(NOTE),
      );
      expect(container.firstElementChild).toHaveClass("w-45", "shrink-0");
    });
  });

  describe("given variant value", () => {
    it("renders the value right-aligned with the note", () => {
      const { container } = renderAside({
        variant: "value",
        text: TEXT,
        note: NOTE,
      });

      expect(container.firstElementChild).toHaveClass(
        "items-end",
        "text-right",
      );
      expect(container.firstElementChild).not.toHaveClass("w-45");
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
      { variant: "twoLines", text: "   " },
      { variant: "value", text: "" },
    ])('renders "brak danych" for %j', (props) => {
      const { container } = renderAside(props);

      expect(container).toHaveTextContent(/^brak danych$/);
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
    ])("keeps it in full and wraps it in the fixed width for $variant", (props) => {
      const { container } = renderAside(props);

      expect(container.firstElementChild).toHaveClass("w-45", "max-w-full");
      for (const line of screen.getAllByText(LONG_TEXT)) {
        expect(line).toHaveClass("wrap-anywhere");
      }
    });
  });

  describe("given a long value", () => {
    it("keeps it in full and wraps it inside the available width", () => {
      const { container } = renderAside({
        variant: "value",
        text: LONG_TEXT,
        note: LONG_TEXT,
      });

      expect(container.firstElementChild).toHaveClass("max-w-full");
      for (const line of screen.getAllByText(LONG_TEXT)) {
        expect(line).toHaveClass("wrap-anywhere");
      }
    });
  });

  describe("given it is the end of a RowBase", () => {
    it.each<RowAsideProps>([
      { variant: "icon", icon: ICON, text: TEXT, note: NOTE },
      { variant: "twoLines", text: TEXT, note: NOTE },
      { variant: "value", text: TEXT, note: NOTE },
    ])("renders the $variant aside after the title", (props) => {
      renderInRow(props);

      expect(
        screen
          .getByText(ROW_TITLE)
          .compareDocumentPosition(screen.getByText(TEXT)),
      ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
      expect(screen.getByText(NOTE)).toBeInTheDocument();
    });

    it("keeps the title and the full long text", () => {
      renderInRow({ variant: "twoLines", text: LONG_TEXT, note: NOTE });

      expect(screen.getByText(ROW_TITLE)).toBeInTheDocument();
      expect(screen.getByText(LONG_TEXT)).toBeInTheDocument();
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
