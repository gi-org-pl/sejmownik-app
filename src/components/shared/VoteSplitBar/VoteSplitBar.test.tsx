import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, vi } from "vitest";
import { VOTE_SPLIT_BAR_TEST_IDS as IDS, VoteSplitBar } from "./VoteSplitBar";
import type {
  VoteSplitBarProps,
  VoteSplitBarResult,
} from "./VoteSplitBar.types";

const defaultProps: VoteSplitBarProps = {
  forCount: 40,
  againstCount: 30,
  abstainCount: 10,
  absentCount: 20,
  result: "for",
};

const renderBar = (props: Partial<VoteSplitBarProps> = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <VoteSplitBar {...defaultProps} {...props} />
    </I18nProvider>,
  );

const getSegmentIds = () =>
  Array.from(screen.getByTestId(IDS.segments).children, (segment) =>
    segment.getAttribute("data-testid"),
  ).filter((id) => id !== IDS.absent);

const spyOnWarn = () => vi.spyOn(console, "warn").mockImplementation(() => {});

describe("<VoteSplitBar />", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given fill partial", () => {
    it("renders for before against when there are more votes for", () => {
      renderBar();

      expect(getSegmentIds()).toEqual([IDS.for, IDS.against, IDS.abstain]);
    });

    it("renders against first when there are more votes against", () => {
      renderBar({ forCount: 30, againstCount: 40 });

      expect(getSegmentIds()).toEqual([IDS.against, IDS.for, IDS.abstain]);
    });

    it("keeps for first when both are equal", () => {
      renderBar({ forCount: 35, againstCount: 35 });

      expect(getSegmentIds()).toEqual([IDS.for, IDS.against, IDS.abstain]);
    });

    it("keeps abstained last even when it is the biggest", () => {
      renderBar({ forCount: 10, againstCount: 20, abstainCount: 50 });

      expect(getSegmentIds()).toEqual([IDS.against, IDS.for, IDS.abstain]);
    });

    it("leaves the rest of the track empty for people who did not vote", () => {
      renderBar();

      expect(screen.getByTestId(IDS.for)).toHaveStyle({ width: "40%" });
      expect(screen.getByTestId(IDS.against)).toHaveStyle({ width: "30%" });
      expect(screen.getByTestId(IDS.abstain)).toHaveStyle({ width: "10%" });
    });
  });

  describe("given fill full", () => {
    it("makes the segments fill the whole bar", () => {
      renderBar({ fill: "full" });

      expect(screen.getByTestId(IDS.for)).toHaveStyle({ width: "50%" });
      expect(screen.getByTestId(IDS.against)).toHaveStyle({ width: "37.5%" });
      expect(screen.getByTestId(IDS.abstain)).toHaveStyle({ width: "12.5%" });
    });

    it("does not draw people who did not vote", () => {
      renderBar({ fill: "full" });

      expect(getSegmentIds()).toEqual([IDS.for, IDS.against, IDS.abstain]);
    });
  });

  describe("given each result", () => {
    it.each([
      ["tick", "for", "vote-check"],
      ["cross", "against", "vote-cross"],
      ["abstention", "abstain", "vote-abstain"],
    ] as const)('renders the %s marker for "%s"', (_, result, icon) => {
      renderBar({ result });

      expect(screen.getByTestId(IDS.marker).firstElementChild).toHaveStyle({
        maskImage: expect.stringContaining(icon),
      });
      expect(screen.getByTestId(IDS.segments)).toHaveClass("left-4");
    });

    it('renders no marker for "none"', () => {
      const warn = spyOnWarn();

      renderBar({ result: "none" });

      expect(screen.queryByTestId(IDS.marker)).not.toBeInTheDocument();
      expect(screen.getByTestId(IDS.segments)).toHaveClass("left-px");
      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given an unknown result", () => {
    it("renders no marker and warns in development", () => {
      const warn = spyOnWarn();

      renderBar({ result: "won" as VoteSplitBarResult });

      expect(screen.queryByTestId(IDS.marker)).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("won"));
    });
  });

  describe("given a segment with value 0", () => {
    it("omits it from the bar", () => {
      renderBar({ againstCount: 0 });

      expect(getSegmentIds()).toEqual([IDS.for, IDS.abstain]);
    });
  });

  describe("given only one non-zero segment", () => {
    it("keeps its end flat before the empty part", () => {
      renderBar({ againstCount: 0, abstainCount: 0 });

      expect(screen.getByTestId(IDS.for)).not.toHaveClass("rounded-full");
      expect(screen.getByTestId(IDS.segments)).toHaveClass("rounded-full");
    });
  });

  describe("given a very small non-zero segment", () => {
    it("keeps it in the bar", () => {
      renderBar({ forCount: 150, againstCount: 3, abstainCount: 3 });

      expect(screen.getByTestId(IDS.against)).toBeInTheDocument();
    });

    it("keeps a small first segment visible beside the marker", () => {
      renderBar({ forCount: 1, againstCount: 0, abstainCount: 150 });

      expect(screen.getByTestId(IDS.for)).toHaveClass("min-w-5");
      expect(screen.getByTestId(IDS.abstain)).not.toHaveClass("min-w-5");
    });
  });

  describe("given a small first segment and a few absent", () => {
    it("reserves the empty part so it cannot be taken over", () => {
      renderBar({
        forCount: 1,
        againstCount: 0,
        abstainCount: 150,
        absentCount: 3,
      });

      const absent = screen.getByTestId(IDS.absent);

      expect(absent).toHaveClass("shrink-0");
      expect(Number.parseFloat(absent.style.width)).toBeCloseTo(2, 1);
    });
  });

  describe("given everyone voted", () => {
    it("leaves no empty part in the partial bar", () => {
      renderBar({ forCount: 50, againstCount: 50, absentCount: 0 });

      expect(screen.queryByTestId(IDS.absent)).not.toBeInTheDocument();

      expect(screen.getByTestId(IDS.for)).toHaveStyle({
        width: `${(50 / 110) * 100}%`,
      });
      expect(screen.getByTestId(IDS.abstain)).toHaveStyle({
        width: `${(10 / 110) * 100}%`,
      });
    });
  });

  describe("given all counts 0", () => {
    it("renders an empty track", () => {
      renderBar({
        forCount: 0,
        againstCount: 0,
        abstainCount: 0,
        absentCount: 0,
      });

      expect(screen.getByTestId(IDS.track)).toBeInTheDocument();
      expect(screen.getByTestId(IDS.segments)).toBeEmptyDOMElement();
      expect(screen.getByTestId(IDS.marker)).toBeInTheDocument();
    });
  });

  describe("given an invalid count", () => {
    it("treats it as 0 and warns in development", () => {
      const warn = spyOnWarn();

      renderBar({
        againstCount: -3,
        abstainCount: undefined as unknown as number,
      });

      expect(getSegmentIds()).toEqual([IDS.for]);
      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Za: 40, Przeciw: 0, Wstrzymało się: 0, Nie głosowało: 20",
      );
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining("againstCount: -3, abstainCount: undefined"),
      );
    });
  });

  describe("accessibility", () => {
    it("exposes one image whose label reads every count with its meaning", () => {
      renderBar({ "aria-label": "Podział głosów klubu KO" });

      expect(screen.getAllByRole("img")).toHaveLength(1);
      expect(screen.getByRole("img")).toHaveAccessibleName(
        "Podział głosów klubu KO. Za: 40, Przeciw: 30, Wstrzymało się: 10, Nie głosowało: 20",
      );
    });

    it("hides the marker and the segments from assistive technology", () => {
      renderBar();

      for (const id of [IDS.track, IDS.segments, IDS.marker]) {
        expect(screen.getByTestId(id)).toHaveAttribute("aria-hidden", "true");
      }
    });
  });

  describe("when the user clicks the bar", () => {
    it("does nothing: the bar is not interactive", () => {
      const { container } = renderBar();
      const markup = container.innerHTML;

      fireEvent.click(screen.getByRole("img"));

      expect(container.innerHTML).toBe(markup);
      expect(container.querySelector("button, a, [tabindex]")).toBeNull();
    });
  });
});
