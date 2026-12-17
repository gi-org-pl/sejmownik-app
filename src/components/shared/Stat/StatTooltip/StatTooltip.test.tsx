import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";
import { STAT_TOOLTIP_TEST_IDS as IDS, StatTooltip } from "./StatTooltip";

const TEXT = "2024: 96,1% głosowań";

const renderTooltip = (text?: string) =>
  render(
    <StatTooltip text={text} className="block">
      <div data-testid="graphic" />
    </StatTooltip>,
  );

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("<StatTooltip />", () => {
  describe("given no text", () => {
    it("renders the graphic hidden and not focusable", () => {
      renderTooltip();

      expect(screen.getByTestId("graphic").parentElement).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.queryByTestId(IDS.trigger)).not.toBeInTheDocument();
    });
  });

  describe("given a text", () => {
    it("is focusable and named by the text", () => {
      renderTooltip(TEXT);

      const trigger = screen.getByRole("img", { name: TEXT });

      expect(trigger).toHaveAttribute("tabindex", "0");
    });
  });

  describe("when hovered", () => {
    it("shows the text", async () => {
      renderTooltip(TEXT);

      fireEvent.pointerMove(screen.getByTestId(IDS.trigger), {
        pointerType: "mouse",
      });

      expect(await screen.findByRole("tooltip")).toHaveTextContent(TEXT);
    });

    it("hides the text when the pointer leaves", async () => {
      renderTooltip(TEXT);
      const trigger = screen.getByTestId(IDS.trigger);

      fireEvent.pointerMove(trigger, { pointerType: "mouse" });
      await screen.findByRole("tooltip");
      fireEvent.pointerLeave(trigger, { pointerType: "mouse" });

      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });

    it("stays controlled through hover, two taps and leaving", async () => {
      const error = vi.spyOn(console, "error").mockImplementation(() => {});
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      renderTooltip(TEXT);
      const trigger = screen.getByTestId(IDS.trigger);

      fireEvent.pointerMove(trigger, { pointerType: "mouse" });
      await screen.findByRole("tooltip");
      fireEvent.click(trigger);
      fireEvent.click(trigger);

      expect(screen.getByRole("tooltip")).toBeInTheDocument();

      fireEvent.pointerLeave(trigger, { pointerType: "mouse" });

      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
      expect([...error.mock.calls, ...warn.mock.calls].join(" ")).not.toMatch(
        /controlled/,
      );
    });
  });

  describe("when focused", () => {
    it("shows the text", async () => {
      renderTooltip(TEXT);

      act(() => screen.getByTestId(IDS.trigger).focus());

      expect(await screen.findByRole("tooltip")).toHaveTextContent(TEXT);
    });

    it("closes on Escape while focused", async () => {
      renderTooltip(TEXT);
      const trigger = screen.getByTestId(IDS.trigger);

      act(() => trigger.focus());
      await screen.findByRole("tooltip");
      fireEvent.keyDown(trigger, { key: "Escape" });

      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });
  });

  describe("when tapped", () => {
    it("shows the text until tapped again", async () => {
      renderTooltip(TEXT);
      const trigger = screen.getByTestId(IDS.trigger);

      fireEvent.click(trigger);

      expect(await screen.findByRole("tooltip")).toHaveTextContent(TEXT);

      fireEvent.click(trigger);

      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });

    it("closes on Escape", async () => {
      renderTooltip(TEXT);
      const trigger = screen.getByTestId(IDS.trigger);

      fireEvent.click(trigger);
      await screen.findByRole("tooltip");
      fireEvent.keyDown(trigger, { key: "Escape" });

      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });

    it("keeps open on other keys and closes on blur", async () => {
      renderTooltip(TEXT);
      const trigger = screen.getByTestId(IDS.trigger);

      fireEvent.click(trigger);
      fireEvent.keyDown(trigger, { key: "Tab" });

      expect(await screen.findByRole("tooltip")).toBeInTheDocument();

      fireEvent.blur(trigger);

      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });
  });
});
