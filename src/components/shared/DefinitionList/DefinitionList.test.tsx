import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import {
  fireEvent,
  render as renderBase,
  screen,
} from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";
import { DefinitionList } from "./DefinitionList";
import type { DefinitionListItem } from "./DefinitionList.types";

const Wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const render = (ui: ReactElement) => renderBase(ui, { wrapper: Wrapper });

const INFO = "Krótki opis kluczowych pojęć.";

const threeItems: DefinitionListItem[] = [
  {
    key: "druk",
    term: "Druk",
    description: "Dokument zawierający projekt ustawy.",
  },
  {
    key: "czytanie",
    term: "Czytanie",
    description: "Omówienie projektu ustawy w Sejmie.",
  },
  {
    key: "wiekszosc",
    term: "Większość bezwzględna",
    description: "Więcej niż połowa ważnie oddanych głosów.",
  },
];

describe("<DefinitionList />", () => {
  describe("given three items", () => {
    it("renders each term as a dt with its description as a dd", () => {
      const { container } = render(
        <DefinitionList title="Słowniczek" items={threeItems} />,
      );

      expect(screen.getByText("Słowniczek")).toBeInTheDocument();

      const terms = container.querySelectorAll("dt");
      const descriptions = container.querySelectorAll("dd");

      expect(terms).toHaveLength(3);
      expect(descriptions).toHaveLength(3);
      expect(terms[0]).toHaveTextContent("Druk");
      expect(descriptions[0]).toHaveTextContent(
        "Dokument zawierający projekt ustawy.",
      );
      expect(terms[1]).toHaveTextContent("Czytanie");
      expect(descriptions[1]).toHaveTextContent(
        "Omówienie projektu ustawy w Sejmie.",
      );
      expect(terms[2]).toHaveTextContent("Większość bezwzględna");
      expect(descriptions[2]).toHaveTextContent(
        "Więcej niż połowa ważnie oddanych głosów.",
      );
    });
  });

  describe("given several items", () => {
    it("draws a divider between items but not after the last one", () => {
      const { container } = render(
        <DefinitionList title="Słowniczek" items={threeItems} />,
      );

      const itemWrappers = container.querySelectorAll("dl > div");
      expect(itemWrappers[0]).toHaveClass("border-b");
      expect(itemWrappers[1]).toHaveClass("border-b");
      expect(itemWrappers[2]).not.toHaveClass("border-b");
    });
  });

  describe("given a single item", () => {
    it("renders it without a trailing divider", () => {
      const { container } = render(
        <DefinitionList title="Słowniczek" items={[threeItems[0]!]} />,
      );

      const itemWrappers = container.querySelectorAll("dl > div");
      expect(itemWrappers).toHaveLength(1);
      expect(itemWrappers[0]).not.toHaveClass("border-b");
    });
  });

  describe("given an item with a null description", () => {
    it("renders the term without a description line", () => {
      const { container } = render(
        <DefinitionList
          title="Słowniczek"
          items={[{ key: "druk", term: "Druk", description: null }]}
        />,
      );

      expect(container.querySelector("dt")).toHaveTextContent("Druk");
      expect(container.querySelector("dd")).not.toBeInTheDocument();
    });
  });

  describe("given no items and an empty message", () => {
    it("renders the title and the empty message", () => {
      render(
        <DefinitionList
          title="Słowniczek"
          items={[]}
          emptyMessage="Brak haseł w słowniczku"
        />,
      );

      expect(screen.getByText("Słowniczek")).toBeInTheDocument();
      expect(screen.getByText("Brak haseł w słowniczku")).toBeInTheDocument();
      expect(document.querySelector("dt")).not.toBeInTheDocument();
    });
  });

  describe("given no items and no empty message", () => {
    it("renders the title only", () => {
      const { container } = render(
        <DefinitionList title="Słowniczek" items={[]} />,
      );

      expect(screen.getByText("Słowniczek")).toBeInTheDocument();
      expect(container.querySelector("dl")).not.toBeInTheDocument();
      expect(
        screen.getByRole("heading", { name: "Słowniczek" }),
      ).toBeInTheDocument();
      expect(container.querySelectorAll("p")).toHaveLength(0);
    });
  });

  describe("given a source without a link", () => {
    it("renders the source label with the link icon", () => {
      const { container } = render(
        <DefinitionList
          title="Szczegóły"
          items={threeItems}
          source={{ label: "Źródło danych: api.sejm.gov.pl" }}
        />,
      );

      expect(
        screen.getByText("Źródło danych: api.sejm.gov.pl"),
      ).toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(
        container.querySelector("[aria-hidden='true']"),
      ).toBeInTheDocument();
    });
  });

  describe("given a source with a link", () => {
    it("renders the source label as a link", () => {
      render(
        <DefinitionList
          title="Szczegóły"
          items={threeItems}
          source={{
            label: "Źródło danych: api.sejm.gov.pl",
            href: "https://api.sejm.gov.pl",
          }}
        />,
      );

      expect(
        screen.getByRole("link", {
          name: "Źródło danych: api.sejm.gov.pl otwiera się w nowej karcie",
        }),
      ).toHaveAttribute("href", "https://api.sejm.gov.pl");
    });
  });

  describe("given a title", () => {
    it("renders a level 2 heading by default and no info button", () => {
      render(<DefinitionList title="Słowniczek" items={threeItems} />);

      expect(
        screen.getByRole("heading", { level: 2, name: "Słowniczek" }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("renders the heading at the given level", () => {
      render(
        <DefinitionList
          title="Słowniczek"
          items={threeItems}
          headingLevel={3}
        />,
      );

      expect(
        screen.getByRole("heading", { level: 3, name: "Słowniczek" }),
      ).toBeInTheDocument();
    });
  });

  describe("given an info text", () => {
    it("opens it in a dialog on info click and closes it again", () => {
      render(
        <DefinitionList title="Słowniczek" items={threeItems} info={INFO} />,
      );

      expect(screen.queryByText(INFO)).not.toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Co to znaczy?" }));

      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveTextContent(INFO);

      fireEvent.keyDown(dialog, { key: "Escape" });
      fireEvent.transitionEnd(dialog.parentElement as HTMLElement);

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  describe("given duplicate item keys", () => {
    it("logs a development warning and still renders both items", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

      const { container } = render(
        <DefinitionList
          title="Słowniczek"
          items={[
            { key: "dup", term: "Pierwszy", description: "A" },
            { key: "dup", term: "Drugi", description: "B" },
          ]}
        />,
      );

      expect(container.querySelectorAll("dt")).toHaveLength(2);
      expect(warn).toHaveBeenCalled();
      warn.mockRestore();
    });
  });
});
