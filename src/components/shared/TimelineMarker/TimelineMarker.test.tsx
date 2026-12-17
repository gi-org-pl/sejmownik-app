import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, type MockInstance, vi } from "vitest";
import { TimelineMarker } from "./TimelineMarker";
import {
  TIMELINE_MARKER_TEST_IDS as IDS,
  TIMELINE_STATES,
} from "./TimelineMarker.constants";
import type { TimelineState } from "./TimelineMarker.types";

const EXPECTED: Record<TimelineState, { className: string[]; glyph: boolean }> =
  {
    done: { className: ["bg-gi-primary"], glyph: true },
    current: {
      className: [
        "border-2",
        "border-gi-secondary",
        "bg-gi-secondary",
        "inset-ring-5",
        "inset-ring-white",
      ],
      glyph: false,
    },
    pending: {
      className: ["border", "border-gi-dark-ash", "bg-white"],
      glyph: false,
    },
    rejected: { className: ["bg-gi-red"], glyph: true },
    votedFor: { className: ["bg-gi-green"], glyph: true },
  };

describe("<TimelineMarker />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  describe.each(TIMELINE_STATES)("given state %s", (state) => {
    it("renders the matching marker", () => {
      render(<TimelineMarker state={state} />);

      const marker = screen.getByTestId(IDS.root);
      const expected = EXPECTED[state];

      expect(marker).toHaveClass(
        "size-6",
        "rounded-full",
        ...expected.className,
      );
      expect(marker).toHaveAttribute("data-state", state);
      expect(Boolean(screen.queryByTestId(IDS.glyph))).toBe(expected.glyph);
      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe.each([
    ["done", "check.svg"],
    ["votedFor", "check.svg"],
    ["rejected", "cross.svg"],
  ] as const)("given state %s", (state, icon) => {
    it(`draws the ${icon} icon`, () => {
      render(<TimelineMarker state={state} />);

      expect(screen.getByTestId(IDS.glyph)).toHaveStyle({
        maskImage: expect.stringContaining(icon),
      });
    });
  });

  describe("given an unknown state", () => {
    it("renders the pending marker and warns in development", () => {
      render(<TimelineMarker state={"lost" as TimelineState} />);

      expect(screen.getByTestId(IDS.root)).toHaveAttribute(
        "data-state",
        "pending",
      );
      expect(warn).toHaveBeenCalledWith(
        'TimelineMarker: unknown state "lost", rendering pending',
      );
    });

    it("does not warn in production", () => {
      vi.stubEnv("DEV", false);

      render(<TimelineMarker state={"lost" as TimelineState} />);

      expect(warn).not.toHaveBeenCalled();
    });
  });

  it("is hidden from assistive tech", () => {
    render(<TimelineMarker state="current" />);

    expect(screen.getByTestId(IDS.root)).toHaveAttribute("aria-hidden", "true");
  });
});
