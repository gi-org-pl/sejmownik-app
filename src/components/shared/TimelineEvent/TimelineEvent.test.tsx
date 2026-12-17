import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, type MockInstance, vi } from "vitest";
import {
  TIMELINE_MARKER_TEST_IDS,
  TIMELINE_STATES,
} from "../TimelineMarker/TimelineMarker.constants";
import type { TimelineState } from "../TimelineMarker/TimelineMarker.types";
import { VOTE_SPLIT_BAR_TEST_IDS } from "../VoteSplitBar/VoteSplitBar";
import { TimelineEvent } from "./TimelineEvent";
import { TIMELINE_EVENT_TEST_IDS as IDS } from "./TimelineEvent.constants";
import type { TimelineEventProps } from "./TimelineEvent.types";

const defaultProps: TimelineEventProps = {
  date: "2026-10-08",
  title: "III czytanie: głosowanie nad całością",
  description: "Sejm uchwalił ustawę.",
  state: "done",
};

const STATE_TEXT: Record<TimelineState, string> = {
  done: "Zakończone:",
  current: "Trwa:",
  pending: "Zaplanowane:",
  rejected: "Odrzucone:",
  votedFor: "Przegłosowane za:",
};

const NOT_CURRENT_STATES = TIMELINE_STATES.filter(
  (state) => state !== "current",
);

const renderEvent = (props: Partial<TimelineEventProps> = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <ol>
        <TimelineEvent {...defaultProps} {...props} />
      </ol>
    </I18nProvider>,
  );

describe("<TimelineEvent />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe.each(TIMELINE_STATES)("given state %s", (state) => {
    it("renders the marker, date, title and state text", () => {
      renderEvent({ state });

      expect(screen.getByTestId(TIMELINE_MARKER_TEST_IDS.root)).toHaveAttribute(
        "data-state",
        state,
      );
      expect(screen.getByText("8 paź 2026")).toBeInTheDocument();
      expect(
        screen.getByText("III czytanie: głosowanie nad całością"),
      ).toBeInTheDocument();
      expect(screen.getByText(STATE_TEXT[state])).toHaveClass("sr-only");
    });

    it("colours the date by state", () => {
      renderEvent({ state });

      expect(screen.getByTestId(IDS.date)).toHaveClass(
        state === "current" ? "text-gi-secondary" : "text-gi-dark-gray",
      );
    });
  });

  describe("given state current", () => {
    it("marks the item with aria-current step", () => {
      renderEvent({ state: "current" });

      expect(screen.getByRole("listitem")).toHaveAttribute(
        "aria-current",
        "step",
      );
    });
  });

  describe.each(NOT_CURRENT_STATES)("given state %s", (state) => {
    it("does not set aria-current", () => {
      renderEvent({ state });

      expect(screen.getByRole("listitem")).not.toHaveAttribute("aria-current");
    });
  });

  describe("given default props", () => {
    it("renders a list item", () => {
      renderEvent();

      expect(screen.getByTestId(IDS.root).tagName).toBe("LI");
    });

    it("renders the line", () => {
      renderEvent();

      expect(screen.getByTestId(IDS.line)).toBeInTheDocument();
    });
  });

  describe("given an ISO date", () => {
    it("renders the formatted date in a time element with the ISO value", () => {
      renderEvent();

      const time = screen.getByText("8 paź 2026");

      expect(time.tagName).toBe("TIME");
      expect(time).toHaveAttribute("datetime", "2026-10-08");
      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given isDeadline", () => {
    it("prefixes the date with do", () => {
      renderEvent({ date: "2026-11-07", isDeadline: true });

      expect(screen.getByText("do 7 lis 2026").tagName).toBe("TIME");
    });
  });

  describe("given an invalid date", () => {
    it("keeps the empty date cell and warns in development", () => {
      renderEvent({ date: "8 paź 2026" });

      expect(screen.getByTestId(IDS.date)).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledWith(
        'TimelineEvent: invalid date "8 paź 2026", rendering an empty date cell',
      );
    });
  });

  describe("given hasNext false", () => {
    it("renders no line", () => {
      renderEvent({ hasNext: false });

      expect(screen.queryByTestId(IDS.line)).not.toBeInTheDocument();
    });
  });

  describe("given no description", () => {
    it("renders the title only", () => {
      renderEvent({ description: undefined });

      expect(
        screen.getByText("III czytanie: głosowanie nad całością"),
      ).toBeInTheDocument();
      expect(
        screen.queryByText("Sejm uchwalił ustawę."),
      ).not.toBeInTheDocument();
      expect(screen.getByTestId(IDS.line)).toBeInTheDocument();
    });
  });

  describe("given no date", () => {
    it("keeps the empty date cell", () => {
      renderEvent({ date: null });

      const cell = screen.getByTestId(IDS.date);

      expect(cell).toBeEmptyDOMElement();
      expect(cell).toHaveClass("hidden", "md:block");
      expect(screen.queryByRole("time")).not.toBeInTheDocument();
    });

    it("does not warn", () => {
      renderEvent({ date: null });

      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given no date and isDeadline", () => {
    it("renders no deadline prefix", () => {
      renderEvent({ date: null, isDeadline: true });

      expect(screen.getByTestId(IDS.date)).toBeEmptyDOMElement();
      expect(screen.queryByText(/^do /)).not.toBeInTheDocument();
    });
  });

  describe("given votes", () => {
    it("renders the hidden vote bar without a result marker and the legend", () => {
      renderEvent({
        state: "votedFor",
        votes: {
          forCount: 232,
          againstCount: 197,
          abstainCount: 4,
          absentCount: 27,
        },
      });

      const bar = screen.getByTestId(IDS.votesBar);
      const legend = within(screen.getByTestId(IDS.votes)).getByRole("list", {
        name: "Wynik głosowania",
      });

      expect(bar).toHaveAttribute("aria-hidden", "true");
      expect(
        within(bar).queryByTestId(VOTE_SPLIT_BAR_TEST_IDS.marker),
      ).not.toBeInTheDocument();
      expect(within(legend).getAllByRole("listitem")).toHaveLength(4);
      expect(legend).toHaveTextContent("232 za");
      expect(legend).toHaveTextContent("197 przeciw");
      expect(legend).toHaveTextContent("4 wstrzymało się");
      expect(legend).toHaveTextContent("27 nie głosowało");
    });

    it("shows invalid counts as 0", () => {
      renderEvent({
        votes: {
          forCount: Number.NaN,
          againstCount: 1,
          abstainCount: 0,
          absentCount: 0,
        },
      });

      expect(screen.getByTestId(IDS.votes)).toHaveTextContent("0 za");
    });
  });

  describe("given no votes", () => {
    it("renders no vote bar", () => {
      renderEvent();

      expect(screen.queryByTestId(IDS.votes)).not.toBeInTheDocument();
    });
  });

  describe("given as div", () => {
    it("renders a div instead of a list item", () => {
      render(
        <I18nProvider i18n={i18n}>
          <TimelineEvent {...defaultProps} as="div" />
        </I18nProvider>,
      );

      expect(screen.getByTestId(IDS.root).tagName).toBe("DIV");
      expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    });

    it("keeps aria-current for the current event", () => {
      render(
        <I18nProvider i18n={i18n}>
          <TimelineEvent {...defaultProps} as="div" state="current" />
        </I18nProvider>,
      );

      expect(screen.getByTestId(IDS.root)).toHaveAttribute(
        "aria-current",
        "step",
      );
    });
  });
});
