import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { BillDocumentRow } from "./BillDocumentRow";
import { BILL_DOCUMENT_ROW_TEST_IDS as IDS } from "./BillDocumentRow.constants";
import type { BillDocumentRowProps } from "./BillDocumentRow.types";

const HREF = "https://www.sejm.gov.pl/Sejm10.nsf/druk.xsp?nr=2644";

const DESCRIPTION =
  "Rządowy projekt ustawy o zabezpieczeniu socjalnym osób wykonujących zawód artystyczny";

const PRINT: BillDocumentRowProps = {
  printNumber: "2644",
  description: DESCRIPTION,
  date: "3 cze 2026",
  href: HREF,
};

const renderRow = (props: Partial<BillDocumentRowProps> = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <ul>
        <BillDocumentRow {...PRINT} {...props} />
      </ul>
    </I18nProvider>,
  );

describe("<BillDocumentRow />", () => {
  describe("given a print with all data", () => {
    it('renders "Druk nr", description and date', () => {
      renderRow();

      expect(screen.getByText("Druk nr 2644")).toBeInTheDocument();
      expect(screen.getByText(DESCRIPTION)).toBeInTheDocument();
      expect(screen.getByText("3 cze 2026").tagName).toBe("TIME");
    });

    it("is one external link opening in a new tab", () => {
      renderRow();

      const link = screen.getByRole("link");

      expect(screen.getAllByRole("link")).toHaveLength(1);
      expect(link).toHaveAttribute("href", HREF);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link).toHaveAccessibleName(
        /Druk nr 2644.*otwiera się w nowej karcie na sejm\.gov\.pl/,
      );
    });

    it("renders as a list item with a hidden icon", () => {
      renderRow();

      expect(screen.getByRole("listitem")).toContainElement(
        screen.getByRole("link"),
      );
      expect(screen.getByTestId(IDS.icon)).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("given as div", () => {
    it("renders without a list item", () => {
      render(
        <I18nProvider i18n={i18n}>
          <BillDocumentRow {...PRINT} as="div" />
        </I18nProvider>,
      );

      expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
      expect(screen.getByRole("link")).toBeInTheDocument();
    });
  });

  describe("given no description", () => {
    it("renders number and date only", () => {
      renderRow({ description: null });

      expect(screen.queryByText(DESCRIPTION)).not.toBeInTheDocument();
      expect(screen.getByText("Druk nr 2644")).toBeInTheDocument();
      expect(screen.getByText("3 cze 2026")).toBeInTheDocument();
    });
  });

  describe("given a blank description", () => {
    it("renders no description", () => {
      renderRow({ description: "  " });

      expect(screen.queryByText(DESCRIPTION)).not.toBeInTheDocument();
      expect(screen.getByText("Druk nr 2644")).toBeInTheDocument();
      expect(screen.getByText("3 cze 2026")).toBeInTheDocument();
    });
  });

  describe("given no date", () => {
    it("renders no date", () => {
      const { container } = renderRow({ date: null });

      expect(container.querySelector("time")).toBeNull();
      expect(screen.getByText("Druk nr 2644")).toBeInTheDocument();
    });
  });
});
