import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { ReportRow } from "./ReportRow";
import { REPORT_ROW_TEST_IDS as IDS } from "./ReportRow.constants";
import type { ReportRowProps } from "./ReportRow.types";

const URL_PDF = "https://www.sejm.gov.pl/oswiadczenia/2025/kowalski.pdf";

const ROW: ReportRowProps = {
  year: 2025,
  amount: "1 240 000 zł",
  share: 100,
  change: { type: "increase", label: "+86 000 zł" },
  isLatest: true,
  documentUrl: URL_PDF,
};

const renderRow = (props: Partial<ReportRowProps> = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <ul>
        <ReportRow {...ROW} {...props} />
      </ul>
    </I18nProvider>,
  );

describe("<ReportRow />", () => {
  it("renders a list item with the year and amount and a hidden bar", () => {
    renderRow();

    const item = screen.getByRole("listitem");
    expect(item).toHaveTextContent("2025");
    expect(item).toHaveTextContent("1 240 000 zł");
    expect(screen.getByTestId(IDS.bar)).toHaveAttribute("aria-hidden", "true");
  });

  describe("given the latest year", () => {
    it("draws the bar in the strong tone", () => {
      renderRow({ share: 72 });

      const fill = screen.getByTestId(IDS.barFill);
      expect(fill).toHaveClass("bg-gi-primary");
      expect(fill).toHaveStyle({ width: "72%" });
    });
  });

  describe("given an earlier year", () => {
    it("draws the bar in the light tone", () => {
      renderRow({ isLatest: false, share: 93 });

      const fill = screen.getByTestId(IDS.barFill);
      expect(fill).toHaveClass("bg-gi-secondary/60");
      expect(fill).not.toHaveClass("bg-gi-primary");
    });
  });

  describe("given an increase / decrease / first", () => {
    it.each([
      [
        { type: "increase", label: "+86 000 zł" },
        "+86 000 zł",
        "text-gi-green-hover",
      ],
      [
        { type: "decrease", label: "−112 000 zł" },
        "−112 000 zł",
        "text-gi-red-hover",
      ],
      [{ type: "first" }, "pierwsze w tej kadencji", "text-gi-dark-gray"],
    ] as const)("renders the matching change text for %j", (change, text, className) => {
      renderRow({ change });

      const cell = screen.getByTestId(IDS.change);
      expect(cell).toHaveTextContent(text);
      expect(cell).toHaveClass(className);
    });
  });

  describe("given null change", () => {
    it("keeps an empty change cell", () => {
      renderRow({ change: null });

      expect(screen.getByTestId(IDS.change)).toBeEmptyDOMElement();
    });
  });

  describe("given a document url", () => {
    it("renders a PDF link with the year in its name", () => {
      renderRow();

      const link = screen.getByRole("link", {
        name: "Oświadczenie majątkowe za 2025 (PDF), otwiera się w nowej karcie",
      });
      expect(link).toHaveAttribute("href", URL_PDF);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(screen.getByText("Oświadczenie (PDF)")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("given null amount", () => {
    it('renders "brak danych" and an empty bar', () => {
      renderRow({ amount: null, share: 80, change: null });

      expect(screen.getByText("brak danych")).toBeInTheDocument();
      expect(screen.queryByText(/zł/)).not.toBeInTheDocument();
      expect(screen.getByTestId(IDS.barFill)).toHaveStyle({ width: "0%" });
    });
  });

  describe("given a blank amount", () => {
    it('renders "brak danych"', () => {
      renderRow({ amount: "  " });

      expect(screen.getByText("brak danych")).toBeInTheDocument();
    });
  });

  describe("given null document url", () => {
    it.each([null, "  "])("renders no link for %j", (documentUrl) => {
      renderRow({ documentUrl });

      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });

  describe("given a share out of 0-100", () => {
    it.each([
      [140, "100%"],
      [-20, "0%"],
      [null, "0%"],
      [Number.NaN, "0%"],
    ])("clamps %s to %s for drawing", (share, width) => {
      renderRow({ share });

      expect(screen.getByTestId(IDS.barFill)).toHaveStyle({ width });
    });
  });
});
