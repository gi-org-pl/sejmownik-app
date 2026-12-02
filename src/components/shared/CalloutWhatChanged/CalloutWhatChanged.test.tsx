import { render, screen } from "@testing-library/react";
import { CalloutWhatChanged } from "./CalloutWhatChanged";

const TITLE = "Co to jest interpelacja?";
const FIRST_PARAGRAPH =
  "Pisemne pytanie posła do ministra lub innego przedstawiciela rządu.";
const SECOND_PARAGRAPH =
  "Odpowiedź należy się w ciągu 21 dni. Zapytanie to krótsza wersja.";

describe("<CalloutWhatChanged />", () => {
  describe("given a title and a paragraph", () => {
    it("renders the title as a level 3 heading by default", () => {
      render(
        <CalloutWhatChanged title={TITLE}>
          <p>{FIRST_PARAGRAPH}</p>
        </CalloutWhatChanged>,
      );

      expect(
        screen.getByRole("heading", { level: 3, name: TITLE }),
      ).toBeInTheDocument();
    });

    it("renders the paragraph", () => {
      render(
        <CalloutWhatChanged title={TITLE}>
          <p>{FIRST_PARAGRAPH}</p>
        </CalloutWhatChanged>,
      );

      expect(screen.getByText(FIRST_PARAGRAPH).tagName).toBe("P");
    });
  });

  describe("given a heading level", () => {
    it.each([2, 4] as const)("renders the title at level %i", (level) => {
      render(
        <CalloutWhatChanged title={TITLE} headingLevel={level}>
          <p>{FIRST_PARAGRAPH}</p>
        </CalloutWhatChanged>,
      );

      expect(
        screen.getByRole("heading", { level, name: TITLE }),
      ).toBeInTheDocument();
    });
  });

  describe("given two paragraphs", () => {
    it("renders both in order", () => {
      render(
        <CalloutWhatChanged title={TITLE}>
          <p>{FIRST_PARAGRAPH}</p>
          <p>{SECOND_PARAGRAPH}</p>
        </CalloutWhatChanged>,
      );

      const paragraphs = screen
        .getAllByText(/Pisemne pytanie|Odpowiedź należy/)
        .map((paragraph) => paragraph.textContent);

      expect(paragraphs).toEqual([FIRST_PARAGRAPH, SECOND_PARAGRAPH]);
    });
  });

  describe("given a paragraph with a link", () => {
    it("renders the link inside the text", () => {
      render(
        <CalloutWhatChanged title={TITLE}>
          <p>
            Zobacz <a href="/zrozum/interpelacje">pełne wyjaśnienie</a> tego
            pojęcia.
          </p>
        </CalloutWhatChanged>,
      );

      const link = screen.getByRole("link", { name: "pełne wyjaśnienie" });

      expect(link).toHaveAttribute("href", "/zrozum/interpelacje");
      expect(link.closest("p")).toHaveTextContent(
        "Zobacz pełne wyjaśnienie tego pojęcia.",
      );
    });
  });

  describe("given a missing title", () => {
    it("renders nothing", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      const { container } = render(
        <CalloutWhatChanged title="   ">
          <p>{FIRST_PARAGRAPH}</p>
        </CalloutWhatChanged>,
      );

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledOnce();

      warn.mockRestore();
    });
  });

  describe("given empty children", () => {
    it.each([
      ["null", null],
      ["an empty string", ""],
      ["only whitespace", "   "],
    ])("renders nothing for %s", (_label, children) => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      const { container } = render(
        <CalloutWhatChanged title={TITLE}>{children}</CalloutWhatChanged>,
      );

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledOnce();

      warn.mockRestore();
    });
  });

  describe("given long text", () => {
    it("keeps the full text in the DOM", () => {
      const longTitle = "Bardzo długi tytuł ".repeat(20).trim();
      const longParagraph = "Bardzo długi opis ".repeat(60).trim();

      render(
        <CalloutWhatChanged title={longTitle}>
          <p>{longParagraph}</p>
        </CalloutWhatChanged>,
      );

      expect(
        screen.getByRole("heading", { level: 3, name: longTitle }),
      ).toBeInTheDocument();
      expect(screen.getByText(longParagraph)).toBeInTheDocument();
    });
  });
});
