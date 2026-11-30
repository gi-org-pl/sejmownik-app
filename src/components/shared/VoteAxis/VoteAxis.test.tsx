import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, vi } from "vitest";
import { VOTE_AXIS_TEST_IDS as IDS, VoteAxis } from "./VoteAxis";
import type { VoteAxisProps } from "./VoteAxis.types";

const renderAxis = (props: VoteAxisProps) =>
  render(
    <I18nProvider i18n={i18n}>
      <VoteAxis {...props} />
    </I18nProvider>,
  );

describe("<VoteAxis />", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given typical counts", () => {
    it("renders both numbers", () => {
      renderAxis({ forCount: 187, againstCount: 174 });

      expect(screen.getByTestId(IDS.forNumber)).toHaveTextContent("187");
      expect(screen.getByTestId(IDS.againstNumber)).toHaveTextContent("174");
    });

    it('renders the tick marker for "for" and the cross marker for "against"', () => {
      renderAxis({ forCount: 187, againstCount: 174 });

      expect(screen.getByTestId(IDS.forMarker).firstElementChild).toHaveStyle({
        maskImage: expect.stringContaining("vote-check"),
      });
      expect(
        screen.getByTestId(IDS.againstMarker).firstElementChild,
      ).toHaveStyle({ maskImage: expect.stringContaining("vote-cross") });
    });

    it("sizes the pills by their shares", () => {
      renderAxis({ forCount: 50, againstCount: 50 });

      expect(screen.getByTestId(IDS.forPill).style.width).toBe(
        "calc(0.5 * (100% - 18px))",
      );
      expect(screen.getByTestId(IDS.againstPill).style.width).toBe(
        "calc(0.5 * (100% - 18px))",
      );
    });
  });

  describe("given gap", () => {
    it("renders two separate sides by default", () => {
      renderAxis({ forCount: 187, againstCount: 174 });

      expect(screen.getByTestId(IDS.forPill)).toHaveClass("rounded-full");
      expect(screen.getByTestId(IDS.againstPill)).toHaveClass("rounded-full");
      expect(screen.getByTestId(IDS.forPill).parentElement).toHaveStyle({
        gap: "18px",
      });
    });

    it("renders the sides without a gap when gap is false", () => {
      renderAxis({ forCount: 187, againstCount: 174, gap: false });

      expect(screen.getByTestId(IDS.forPill)).toHaveClass("rounded-l-full");
      expect(screen.getByTestId(IDS.againstPill)).toHaveClass("rounded-r-full");
      expect(screen.getByTestId(IDS.forPill).parentElement?.style.gap).toBe("");
    });
  });

  describe("given one side with 0", () => {
    it("renders no pill for it and keeps its marker and number", () => {
      renderAxis({ forCount: 10, againstCount: 0 });

      expect(screen.queryByTestId(IDS.againstPill)).not.toBeInTheDocument();
      expect(screen.getByTestId(IDS.againstMarker)).toBeInTheDocument();
      expect(screen.getByTestId(IDS.againstNumber)).toHaveTextContent("0");
      expect(screen.getByTestId(IDS.forPill)).toHaveClass("rounded-full");
      expect(screen.getByTestId(IDS.forPill).style.width).toBe("100%");
    });

    it("works the same for the other side", () => {
      renderAxis({ forCount: 0, againstCount: 10 });

      expect(screen.queryByTestId(IDS.forPill)).not.toBeInTheDocument();
      expect(screen.getByTestId(IDS.forNumber)).toHaveTextContent("0");
      expect(screen.getByTestId(IDS.againstPill)).toHaveClass("rounded-full");
    });
  });

  describe("given a very small non-zero side", () => {
    it("keeps it in the bar", () => {
      renderAxis({ forCount: 3, againstCount: 397 });

      expect(screen.getByTestId(IDS.forPill)).toBeInTheDocument();
      expect(screen.getByTestId(IDS.forNumber)).toHaveTextContent("3");
    });
  });

  describe("given both counts 0", () => {
    it("renders an empty track with both markers and zeros", () => {
      renderAxis({ forCount: 0, againstCount: 0 });

      expect(screen.getByTestId(IDS.track)).toBeInTheDocument();
      expect(screen.queryByTestId(IDS.forPill)).not.toBeInTheDocument();
      expect(screen.queryByTestId(IDS.againstPill)).not.toBeInTheDocument();
      expect(screen.getByTestId(IDS.forMarker)).toBeInTheDocument();
      expect(screen.getByTestId(IDS.againstMarker)).toBeInTheDocument();
      expect(screen.getByTestId(IDS.forNumber)).toHaveTextContent("0");
      expect(screen.getByTestId(IDS.againstNumber)).toHaveTextContent("0");
    });
  });

  describe("given an invalid count", () => {
    it("treats it as 0 for the bar and warns in development", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

      renderAxis({ forCount: -4, againstCount: 10 });

      expect(screen.queryByTestId(IDS.forPill)).not.toBeInTheDocument();
      expect(screen.getByTestId(IDS.forNumber)).toHaveTextContent("0");
      expect(warn).toHaveBeenCalledTimes(1);
    });

    it("does not warn for valid counts", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

      renderAxis({ forCount: 4, againstCount: 10 });

      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given one side with 0 and a gap", () => {
    it("draws no gap and puts the zero number in white on the full pill", () => {
      renderAxis({ forCount: 10, againstCount: 0 });

      expect(screen.getByTestId(IDS.forPill).parentElement?.style.gap).toBe("");
      expect(screen.getByTestId(IDS.againstNumber)).toHaveClass("text-white");
    });
  });

  describe("given more invalid counts", () => {
    it.each([
      ["NaN", Number.NaN],
      ["a fraction", 2.5],
      ["a missing value", undefined as unknown as number],
    ])("treats %s as 0 and warns", (_name, value) => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

      renderAxis({ forCount: value, againstCount: 10 });

      expect(screen.queryByTestId(IDS.forPill)).not.toBeInTheDocument();
      expect(screen.getByTestId(IDS.forNumber)).toHaveTextContent("0");
      expect(warn).toHaveBeenCalledTimes(1);
    });

    it("renders the empty track when both counts are invalid", () => {
      vi.spyOn(console, "warn").mockImplementation(() => {});

      renderAxis({ forCount: -1, againstCount: Number.NaN });

      expect(screen.getByTestId(IDS.track)).toBeInTheDocument();
      expect(screen.queryByTestId(IDS.forPill)).not.toBeInTheDocument();
      expect(screen.queryByTestId(IDS.againstPill)).not.toBeInTheDocument();
      expect(screen.getByTestId(IDS.forNumber)).toHaveClass(
        "text-gi-dark-gray",
      );
    });
  });

  describe("given a large count", () => {
    it("groups the number", () => {
      renderAxis({ forCount: 1234, againstCount: 2 });

      expect(screen.getByTestId(IDS.forNumber).textContent).toMatch(/^1\s234$/);
    });
  });

  describe("accessibility", () => {
    it("exposes one image whose label reads both numbers with their meaning", () => {
      renderAxis({ forCount: 187, againstCount: 174 });

      expect(screen.getByRole("img")).toHaveAttribute(
        "aria-label",
        "Za: 187, Przeciw: 174",
      );
    });

    it("puts the aria-label prop in front of the numbers", () => {
      renderAxis({
        forCount: 187,
        againstCount: 174,
        "aria-label": "Wynik głosowania w Sejmie",
      });

      expect(screen.getByRole("img")).toHaveAttribute(
        "aria-label",
        "Wynik głosowania w Sejmie. Za: 187, Przeciw: 174",
      );
    });

    it("hides the visible numbers and markers from assistive technology", () => {
      renderAxis({ forCount: 187, againstCount: 174 });

      for (const id of [IDS.forNumber, IDS.againstNumber]) {
        expect(
          screen.getByTestId(id).closest("[aria-hidden='true']"),
        ).not.toBeNull();
      }
      expect(screen.getByTestId(IDS.forMarker)).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.getByTestId(IDS.againstMarker)).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("has no focusable elements", () => {
      const { container } = renderAxis({ forCount: 1, againstCount: 2 });

      expect(
        container.querySelectorAll("a, button, input, [tabindex]"),
      ).toHaveLength(0);
    });
  });

  describe("when the user clicks the bar", () => {
    it("does nothing: the bar is not interactive", () => {
      const { container } = renderAxis({ forCount: 187, againstCount: 174 });
      const before = container.innerHTML;

      fireEvent.click(screen.getByRole("img"));

      expect(container.innerHTML).toBe(before);
    });
  });
});
