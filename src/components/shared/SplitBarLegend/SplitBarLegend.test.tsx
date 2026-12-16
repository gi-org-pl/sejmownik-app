import { render, screen, within } from "@testing-library/react";
import {
  SPLIT_BAR_LEGEND_TEST_IDS as IDS,
  SplitBarLegend,
} from "./SplitBarLegend";
import type { SplitBarLegendItem } from "./SplitBarLegend.types";

const VOTES: SplitBarLegendItem[] = [
  { id: "for", count: "231", label: "za", tone: "positive" },
  { id: "against", count: "204", label: "przeciw", tone: "negative" },
  { id: "abstain", count: "3", label: "wstrzymało się", tone: "caution" },
  { id: "absent", count: "22", label: "nie głosowało", tone: "neutral" },
];

const BILLS: SplitBarLegendItem[] = [
  { id: "enacted", count: "368", label: "weszły w życie", tone: "enacted" },
  {
    id: "pending",
    count: "23",
    label: "czekają na Senat lub Prezydenta",
    tone: "pending",
  },
  { id: "vetoed", count: "21", label: "zawetowane", tone: "vetoed" },
  {
    id: "inProgress",
    count: "610",
    label: "w pracach Sejmu",
    tone: "inProgress",
  },
  {
    id: "rejected",
    count: "182",
    label: "odrzucone lub wycofane",
    tone: "neutral",
  },
];

const getReadTexts = () =>
  screen.getAllByRole("listitem").map((item) =>
    Array.from(item.childNodes)
      .filter(
        (node) =>
          !(node instanceof HTMLElement) ||
          node.getAttribute("aria-hidden") !== "true",
      )
      .map((node) => node.textContent)
      .join(""),
  );

describe("<SplitBarLegend />", () => {
  describe("given variant slash", () => {
    it("separates items with hidden slashes", () => {
      render(<SplitBarLegend items={VOTES} variant="slash" />);

      const separators = screen.getAllByTestId(IDS.separator);

      expect(separators).toHaveLength(3);
      for (const separator of separators) {
        expect(separator).toHaveTextContent("/");
        expect(separator).toHaveAttribute("aria-hidden", "true");
      }
      const items = screen.getAllByRole("listitem");

      expect(items[0].lastElementChild).toBe(separators[0]);
      expect(
        within(items[items.length - 1]).queryByTestId(IDS.separator),
      ).not.toBeInTheDocument();
      expect(screen.queryByTestId(IDS.marker)).not.toBeInTheDocument();
    });
  });

  describe("given variant markers", () => {
    it("renders a tone marker before each count", () => {
      render(<SplitBarLegend items={BILLS} variant="markers" />);

      const tones = [
        "bg-gi-primary",
        "bg-gi-secondary",
        "bg-gi-orange",
        "bg-gi-ash",
        "bg-white",
      ];

      screen.getAllByRole("listitem").forEach((item, index) => {
        const marker = within(item).getByTestId(IDS.marker);

        expect(item.firstElementChild).toBe(marker);
        expect(marker).toHaveClass(tones[index]);
        expect(marker).toHaveAttribute("aria-hidden", "true");
      });
      expect(screen.queryByTestId(IDS.separator)).not.toBeInTheDocument();
    });

    it("renders vote tones in green, navy and red", () => {
      render(<SplitBarLegend items={VOTES} />);

      const markers = screen.getAllByTestId(IDS.marker);

      expect(markers[0]).toHaveClass("bg-gi-green");
      expect(markers[1]).toHaveClass("bg-gi-red");
      expect(markers[2]).toHaveClass("bg-gi-navy");
      expect(markers[3]).toHaveClass("bg-white", "border");
      for (const marker of markers.slice(0, 3)) {
        expect(marker).not.toHaveClass("border");
      }
    });

    it("outlines only the grey and white markers", () => {
      render(<SplitBarLegend items={BILLS} />);

      const outlined = screen
        .getAllByTestId(IDS.marker)
        .map((marker) => marker.classList.contains("border"));

      expect(outlined).toEqual([false, false, false, true, true]);
    });

    it("is the default variant", () => {
      render(<SplitBarLegend items={VOTES} />);

      expect(screen.getAllByTestId(IDS.marker)).toHaveLength(4);
    });
  });

  describe("given items", () => {
    it("reads each item as count and label in order", () => {
      render(<SplitBarLegend items={VOTES} variant="slash" />);

      expect(screen.getByRole("list")).toBeInTheDocument();
      expect(getReadTexts()).toEqual([
        "231 za",
        "204 przeciw",
        "3 wstrzymało się",
        "22 nie głosowało",
      ]);
    });

    it("keeps every item whole when the line wraps", () => {
      render(<SplitBarLegend items={BILLS} />);

      expect(screen.getByRole("list")).toHaveClass("flex-wrap");
      for (const item of screen.getAllByRole("listitem")) {
        expect(item).toHaveClass("whitespace-nowrap");
      }
    });
  });

  describe("given an aria-label", () => {
    it("names the list", () => {
      render(<SplitBarLegend items={VOTES} aria-label="Wynik głosowania" />);

      expect(
        screen.getByRole("list", { name: "Wynik głosowania" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a count of 0", () => {
    it("shows the zero", () => {
      render(
        <SplitBarLegend items={[{ ...VOTES[0], count: "0" }, VOTES[1]]} />,
      );

      expect(getReadTexts()[0]).toBe("0 za");
    });
  });

  describe("given a repeated id", () => {
    it("renders every item", () => {
      render(<SplitBarLegend items={[VOTES[0], VOTES[0]]} />);

      expect(screen.getAllByRole("listitem")).toHaveLength(2);
    });
  });

  describe("given no items", () => {
    it("renders nothing", () => {
      const { container } = render(<SplitBarLegend items={[]} />);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
