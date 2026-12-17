import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { SectionHeader } from "./SectionHeader";
import type { SectionHeaderProps } from "./SectionHeader.types";

const TITLE = "Jak powstaje prawo";

const renderHeader = (props: SectionHeaderProps) =>
  render(
    <I18nProvider i18n={i18n}>
      <SectionHeader {...props} />
    </I18nProvider>,
  );

describe("<SectionHeader />", () => {
  describe("given only a title", () => {
    it("renders the title as an h1 with no buttons", () => {
      renderHeader({ title: TITLE });

      expect(
        screen.getByRole("heading", { level: 1, name: TITLE }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given level 2", () => {
    it("renders the title as an h2", () => {
      renderHeader({ title: TITLE, level: 2 });

      expect(
        screen.getByRole("heading", { level: 2, name: TITLE }),
      ).toBeInTheDocument();
    });
  });

  describe("given navigation none", () => {
    it("renders no buttons", () => {
      renderHeader({ title: TITLE, navigation: { type: "none" } });

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given navigation next", () => {
    it('renders one "Następne" button', () => {
      renderHeader({
        title: TITLE,
        level: 3,
        navigation: { type: "next", onNext: vi.fn() },
      });

      expect(screen.getAllByRole("button")).toHaveLength(1);
      expect(
        screen.getByRole("button", { name: "Następne" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { level: 3, name: TITLE }),
      ).toBeInTheDocument();
    });

    it("calls onNext on click", () => {
      const onNext = vi.fn();

      renderHeader({ title: TITLE, navigation: { type: "next", onNext } });
      fireEvent.click(screen.getByRole("button", { name: "Następne" }));

      expect(onNext).toHaveBeenCalledTimes(1);
    });
  });

  describe("given navigation both", () => {
    it('renders "Poprzednie" and "Następne" buttons in that order', () => {
      renderHeader({
        title: TITLE,
        navigation: { type: "both", onPrevious: vi.fn(), onNext: vi.fn() },
      });

      expect(
        screen
          .getAllByRole("button")
          .map((button) => button.getAttribute("aria-label")),
      ).toEqual(["Poprzednie", "Następne"]);
    });

    it("calls onPrevious and onNext on click", () => {
      const onPrevious = vi.fn();
      const onNext = vi.fn();

      renderHeader({
        title: TITLE,
        navigation: { type: "both", onPrevious, onNext },
      });
      fireEvent.click(screen.getByRole("button", { name: "Poprzednie" }));
      fireEvent.click(screen.getByRole("button", { name: "Następne" }));

      expect(onPrevious).toHaveBeenCalledTimes(1);
      expect(onNext).toHaveBeenCalledTimes(1);
    });

    it("hides the chevrons from assistive technology", () => {
      renderHeader({
        title: TITLE,
        navigation: { type: "both", onPrevious: vi.fn(), onNext: vi.fn() },
      });

      for (const button of screen.getAllByRole("button")) {
        expect(button.firstElementChild).toHaveAttribute("aria-hidden", "true");
      }
    });
  });

  describe("given previousDisabled", () => {
    it("disables the previous button and does not call it", () => {
      const onPrevious = vi.fn();

      renderHeader({
        title: TITLE,
        navigation: {
          type: "both",
          onPrevious,
          onNext: vi.fn(),
          previousDisabled: true,
        },
      });
      const previous = screen.getByRole("button", { name: "Poprzednie" });

      fireEvent.click(previous);

      expect(previous).toBeDisabled();
      expect(screen.getByRole("button", { name: "Następne" })).toBeEnabled();
      expect(onPrevious).not.toHaveBeenCalled();
    });
  });

  describe("given nextDisabled with both arrows", () => {
    it("disables only the next button", () => {
      renderHeader({
        title: TITLE,
        navigation: {
          type: "both",
          onPrevious: vi.fn(),
          onNext: vi.fn(),
          nextDisabled: true,
        },
      });

      expect(screen.getByRole("button", { name: "Następne" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "Poprzednie" })).toBeEnabled();
    });
  });

  describe("given nextDisabled", () => {
    it("disables the next button", () => {
      renderHeader({
        title: TITLE,
        navigation: { type: "next", onNext: vi.fn(), nextDisabled: true },
      });

      expect(screen.getByRole("button", { name: "Następne" })).toBeDisabled();
    });
  });

  describe("given an empty title", () => {
    it("renders nothing for an empty string", () => {
      const { container } = renderHeader({ title: "" });

      expect(container).toBeEmptyDOMElement();
    });

    it("renders nothing for a blank title", () => {
      const { container } = renderHeader({
        title: "  ",
        navigation: { type: "next", onNext: vi.fn() },
      });

      expect(container).toBeEmptyDOMElement();
    });
  });
});
