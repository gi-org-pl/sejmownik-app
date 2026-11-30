import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import type { MockInstance } from "vitest";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { AuthorshipType } from "./AuthorshipType";
import type { AuthorshipTypeProps } from "./AuthorshipType.types";

const SUBMITTER = "Rada Ministrów";

const renderLine = (props: Partial<AuthorshipTypeProps> = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <AuthorshipType submitter={SUBMITTER} {...props} />
    </I18nProvider>,
  );

describe("<AuthorshipType />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
  });

  afterEach(() => {
    warn.mockRestore();
    vi.unstubAllEnvs();
  });

  describe("given a submitter and no onClick", () => {
    it("renders the label and the submitter as plain text", () => {
      const { container } = renderLine();

      expect(container).toHaveTextContent("Wnioskodawca: Rada Ministrów");
      expect(screen.getByText(SUBMITTER).tagName).toBe("STRONG");
      expect(warn).not.toHaveBeenCalled();
    });

    it("renders no button and no chevron", () => {
      renderLine();

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("authorship-type-chevron"),
      ).not.toBeInTheDocument();
    });

    it("hides the icon from assistive technology", () => {
      renderLine();

      expect(screen.getByTestId("authorship-type-icon")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("given onClick", () => {
    it("renders a button with the label and the submitter", () => {
      renderLine({ onClick: () => undefined });

      expect(
        screen.getByRole("button", { name: "Wnioskodawca: Rada Ministrów" }),
      ).toBeInTheDocument();
    });

    it("renders a chevron hidden from assistive technology", () => {
      renderLine({ onClick: () => undefined });

      expect(screen.getByTestId("authorship-type-chevron")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("keeps a visible keyboard focus", () => {
      renderLine({ onClick: () => undefined });

      expect(screen.getByRole("button")).toHaveClass(
        ...FOCUS_CLASS_NAME.split(" "),
      );
    });
  });

  describe("given ariaControls", () => {
    it("points the button at the list", () => {
      renderLine({ onClick: () => undefined, ariaControls: "mps-list" });

      expect(screen.getByRole("button")).toHaveAttribute(
        "aria-controls",
        "mps-list",
      );
    });

    it("sets no aria-controls by default", () => {
      renderLine({ onClick: () => undefined });

      expect(screen.getByRole("button")).not.toHaveAttribute("aria-controls");
    });
  });

  describe("given expanded", () => {
    it("sets aria-expanded true and points the chevron up", () => {
      renderLine({ onClick: () => undefined, expanded: true });

      expect(screen.getByRole("button")).toHaveAttribute(
        "aria-expanded",
        "true",
      );
      expect(screen.getByTestId("authorship-type-chevron")).toHaveClass(
        "rotate-180",
      );
    });
  });

  describe("given expanded by default", () => {
    it("sets aria-expanded false and points the chevron down", () => {
      renderLine({ onClick: () => undefined });

      expect(screen.getByRole("button")).toHaveAttribute(
        "aria-expanded",
        "false",
      );
      expect(screen.getByTestId("authorship-type-chevron")).not.toHaveClass(
        "rotate-180",
      );
    });
  });

  describe("when the user clicks the button", () => {
    it("calls onClick once", () => {
      const handleClick = vi.fn();
      renderLine({ onClick: handleClick });

      fireEvent.click(screen.getByRole("button"));

      expect(handleClick).toHaveBeenCalledTimes(1);
      expect(handleClick).toHaveBeenCalledWith();
    });
  });

  describe("given a long submitter", () => {
    it("keeps the full text in the DOM", () => {
      const longSubmitter =
        "Komisja Polityki Społecznej i Rodziny oraz Komisja Finansów Publicznych";
      renderLine({ submitter: longSubmitter });

      expect(screen.getByText(longSubmitter)).toBeInTheDocument();
    });
  });

  describe("given an empty submitter", () => {
    it("renders nothing and warns in development", () => {
      const { container } = renderLine({ submitter: "   " });

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledTimes(1);
    });

    it("does not warn outside development", () => {
      vi.stubEnv("DEV", false);
      const { container } = renderLine({ submitter: "" });

      expect(container).toBeEmptyDOMElement();
      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given expanded and no onClick", () => {
    it("ignores expanded and warns in development", () => {
      renderLine({ expanded: true });

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledTimes(1);
    });

    it("does not warn outside development", () => {
      vi.stubEnv("DEV", false);
      renderLine({ expanded: true });

      expect(warn).not.toHaveBeenCalled();
    });
  });
});
