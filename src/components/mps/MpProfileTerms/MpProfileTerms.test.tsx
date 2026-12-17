import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { MpProfileTerms } from "./MpProfileTerms";
import type { MpProfileTermsProps } from "./MpProfileTerms.types";

const CURRENT_TERM_NUMBER = 10;

const THREE_TERMS: number[] = [8, 9, 10];

const EIGHT_TERMS: number[] = [3, 4, 5, 6, 7, 8, 9, 10];

const renderTerms = (props: Partial<MpProfileTermsProps> = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <MpProfileTerms
        terms={THREE_TERMS}
        currentTermNumber={CURRENT_TERM_NUMBER}
        {...props}
      />
    </I18nProvider>,
  );

const getLayout = () => screen.getByText("Kadencje Sejmu").parentElement;

const getCircles = () =>
  screen.getAllByRole("listitem").map((item) => item.firstElementChild);

describe("<MpProfileTerms />", () => {
  describe("given labelPosition top", () => {
    it("places the label above the circles", () => {
      renderTerms({ labelPosition: "top" });

      expect(getLayout()).toHaveClass("flex-col", "items-start", "gap-2");
      expect(getLayout()).not.toHaveClass("md:flex-row");
      expect(getLayout()?.firstElementChild).toHaveTextContent(
        "Kadencje Sejmu",
      );
      expect(screen.getByText("Kadencje Sejmu")).toHaveClass(
        "text-xs",
        "leading-4",
        "font-bold",
        "text-gi-dark-gray",
      );
    });
  });

  describe("given labelPosition start", () => {
    it("places the label to the left of the circles", () => {
      renderTerms({ labelPosition: "start" });

      expect(getLayout()).toHaveClass("flex-row", "items-center", "gap-3");
      expect(getLayout()?.firstElementChild).toHaveTextContent(
        "Kadencje Sejmu",
      );
      expect(getLayout()?.lastElementChild).toBe(
        screen.getByRole("list").parentElement,
      );
    });
  });

  describe("given size large", () => {
    it("renders 40 px circles", () => {
      renderTerms({ size: "large" });

      for (const circle of getCircles()) {
        expect(circle).toHaveClass("size-10", "rounded-full", "border-2");
        expect(circle).not.toHaveClass("size-8");
      }
    });
  });

  describe("given size small", () => {
    it("renders 32 px circles", () => {
      renderTerms({ size: "small" });

      for (const circle of getCircles()) {
        expect(circle).toHaveClass("size-8");
        expect(circle).not.toHaveClass("size-10", "md:size-10");
      }
    });
  });

  describe("given defaults", () => {
    it("switches the label at md and sizes the circles to the space", () => {
      renderTerms();

      expect(getLayout()).toHaveClass(
        "flex-col",
        "gap-2",
        "md:flex-row",
        "md:items-center",
        "md:gap-3",
      );
      for (const circle of getCircles()) {
        expect(circle?.className).toContain("size-[clamp(2rem,");
        expect(circle?.className).toContain(",2.5rem)]");
        expect(circle).not.toHaveClass("size-8", "md:size-10");
      }
    });

    it("wraps the circles in a container as wide as a full-size row, capped at the space", () => {
      renderTerms({ terms: EIGHT_TERMS });

      const row = screen.getByRole("list").parentElement;

      expect(row?.style.getPropertyValue("--terms")).toBe("8");
      expect(row).toHaveClass("@container", "max-w-full", "min-w-0");
      expect(row?.className).toContain("w-[calc(var(--terms)");
    });
  });

  describe("given three terms with the last one current", () => {
    it("fills the current circle and keeps past ones light", () => {
      renderTerms();

      const items = screen.getAllByRole("listitem");
      const circles = getCircles();

      expect(items[0]).toHaveAccessibleName("VIII kadencja");
      expect(items[1]).toHaveAccessibleName("IX kadencja");
      expect(items[2]).toHaveAccessibleName("X kadencja, obecna");
      expect(items.map((item) => item.textContent)).toEqual([
        "VIII",
        "IX",
        "X",
      ]);
      expect(circles[2]).toHaveClass(
        "bg-gi-light-primary",
        "text-white",
        "border-gi-ash",
      );
      expect(circles[2]?.querySelector(".bg-gi-light-primary\\/10")).toBeNull();
      expect(circles[0]).toHaveClass(
        "bg-gi-ash",
        "border-gi-ash",
        "text-gi-light-primary",
      );
      expect(circles[0]?.firstElementChild).toHaveClass(
        "bg-gi-light-primary/10",
      );
    });
  });

  describe("given eight terms", () => {
    it("renders eight overlapping circles in one row", () => {
      renderTerms({ terms: EIGHT_TERMS });

      const items = screen.getAllByRole("listitem");

      expect(items).toHaveLength(8);
      expect(screen.getByRole("list")).toHaveClass("flex", "overflow-x-auto");
      expect(screen.getByRole("list")).not.toHaveClass("flex-wrap");
      expect(screen.getByRole("list")).toHaveAccessibleName("Kadencje Sejmu");
      expect(screen.getByRole("list")).toHaveAttribute("tabindex", "0");
      expect(items[0]).not.toHaveClass("-ml-1.5");
      for (const item of items.slice(1)) {
        expect(item).toHaveClass("-ml-1.5", "shrink-0");
      }
    });
  });

  describe("given terms in an order other than chronological", () => {
    it("keeps the input order", () => {
      renderTerms({
        terms: [10, 8],
      });

      const items = screen.getAllByRole("listitem");

      expect(items[0]).toHaveAccessibleName("X kadencja, obecna");
      expect(items[1]).toHaveAccessibleName("VIII kadencja");
    });
  });

  describe("given no terms and the label on top", () => {
    it("renders the no-data text below the label", () => {
      renderTerms({ terms: [], labelPosition: "top" });

      expect(getLayout()).toHaveClass("flex-col", "items-start", "gap-2");
      expect(getLayout()?.lastElementChild).toHaveTextContent("Brak danych");
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
  });

  describe("given no terms", () => {
    it("renders the no-data state", () => {
      renderTerms({ terms: [], labelPosition: "start" });

      expect(screen.getByText("Kadencje Sejmu")).toBeInTheDocument();
      expect(screen.getByText("Brak danych")).toHaveClass(
        "text-sm",
        "leading-5",
        "font-normal",
        "text-gi-dark-gray",
      );
      expect(getLayout()).toHaveClass("flex-row", "items-center");
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
  });

  describe("given a current term missing from terms", () => {
    it("fills no circle", () => {
      renderTerms({ terms: [9] });

      const item = screen.getByRole("listitem");

      expect(item).toHaveAccessibleName("IX kadencja");
      expect(item.firstElementChild).not.toHaveClass("bg-gi-light-primary");
      expect(screen.queryByText(/obecna/)).not.toBeInTheDocument();
    });
  });
});
