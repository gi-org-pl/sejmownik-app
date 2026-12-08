import { render, screen } from "@testing-library/react";
import type { MockInstance } from "vitest";
import { RowTag } from "./RowTag";

const TEXT = "posiedzenie 64";
const LONG_TEXT =
  "Do: Ministra Rodziny, Pracy i Polityki Społecznej oraz Ministra Zdrowia";

describe("<RowTag />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
  });

  afterEach(() => {
    warn.mockRestore();
    vi.unstubAllEnvs();
  });

  describe("given a text", () => {
    it("renders the text as plain, non-interactive content", () => {
      const { container } = render(<RowTag>{TEXT}</RowTag>);

      expect(screen.getByText(TEXT)).toBeInTheDocument();
      expect(container.querySelector("[tabindex]")).not.toBeInTheDocument();
      expect(warn).not.toHaveBeenCalled();
    });

    it("renders no button, no link and no role", () => {
      render(<RowTag>{TEXT}</RowTag>);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(screen.getByText(TEXT)).not.toHaveAttribute("role");
    });
  });

  describe("given a long text", () => {
    it("keeps the full text in the DOM", () => {
      render(<RowTag>{LONG_TEXT}</RowTag>);

      expect(screen.getByText(LONG_TEXT)).toBeInTheDocument();
    });
  });

  describe("given an empty or whitespace-only text", () => {
    it.each([
      "",
      "   ",
    ])("renders nothing and warns in development for %j", (text) => {
      const { container } = render(<RowTag>{text}</RowTag>);

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledWith(
        "RowTag: empty text, nothing is rendered.",
      );
    });

    it("does not warn outside development", () => {
      vi.stubEnv("DEV", false);

      const { container } = render(<RowTag>{""}</RowTag>);

      expect(container).toBeEmptyDOMElement();
      expect(warn).not.toHaveBeenCalled();
    });
  });
});
