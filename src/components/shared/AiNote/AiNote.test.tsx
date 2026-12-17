import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { AiNote } from "./AiNote";
import { AI_NOTE_TEST_IDS as IDS } from "./AiNote.constants";
import type { AiNoteProps } from "./AiNote.types";

const DEFAULT_COPY =
  "Podsumowanie przygotowała sztuczna inteligencja na podstawie dostępnych druków. Może zawierać błędy, wiążący jest tekst ustawy.";

const renderNote = (props: AiNoteProps = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <AiNote {...props} />
    </I18nProvider>,
  );

describe("<AiNote />", () => {
  describe("given no text", () => {
    it("renders the default AI disclaimer", () => {
      renderNote();

      expect(screen.getByRole("note")).toHaveTextContent(DEFAULT_COPY);
    });
  });

  describe("given a text", () => {
    it("renders that text", () => {
      renderNote({ text: "Streszczenie przygotowała sztuczna inteligencja." });

      expect(screen.getByRole("note")).toHaveTextContent(
        "Streszczenie przygotowała sztuczna inteligencja.",
      );
      expect(screen.queryByText(DEFAULT_COPY)).not.toBeInTheDocument();
    });
  });

  describe.each(["", "   "])("given an empty text %j", (text) => {
    it("renders the default disclaimer", () => {
      renderNote({ text });

      expect(screen.getByRole("note")).toHaveTextContent(DEFAULT_COPY);
    });
  });

  it("has role note and a hidden icon", () => {
    renderNote();

    expect(screen.getByRole("note")).toContainElement(
      screen.getByTestId(IDS.icon),
    );
    expect(screen.getByTestId(IDS.icon)).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByTestId(IDS.icon).firstElementChild).toHaveStyle({
      maskImage: expect.stringContaining("info"),
    });
  });
});
