import { fireEvent, render, screen } from "@testing-library/react";
import { PartyLogo } from "./PartyLogo";
import { PARTY_LOGO_TEST_ID } from "./PartyLogo.constants";

const NAME = "Koalicja Obywatelska";
const SRC = "https://example.com/ko.png";

describe("<PartyLogo />", () => {
  describe("given a logoSrc", () => {
    it("renders the image", () => {
      render(<PartyLogo name={NAME} logoSrc={SRC} />);

      expect(screen.getByRole("img", { name: NAME })).toHaveAttribute(
        "src",
        SRC,
      );
      expect(screen.getByRole("img")).toHaveClass("rounded-full");
    });
  });

  describe("given no logoSrc", () => {
    it("renders the first letter of the name in a circle", () => {
      render(<PartyLogo name="  łączymy" />);

      expect(screen.getByText("Ł")).toBeInTheDocument();
      expect(screen.getByRole("img", { name: "łączymy" })).toHaveClass(
        "rounded-full",
      );
    });
  });

  describe("given an image that fails to load", () => {
    it("falls back to the letter circle", () => {
      render(<PartyLogo name={NAME} logoSrc={SRC} />);

      fireEvent.error(screen.getByRole("img", { name: NAME }));

      expect(screen.getByText("K")).toBeInTheDocument();
      expect(screen.getByRole("img", { name: NAME }).tagName).toBe("SPAN");
    });

    it("tries the image again when logoSrc changes", () => {
      const { rerender } = render(<PartyLogo name={NAME} logoSrc={SRC} />);
      fireEvent.error(screen.getByRole("img", { name: NAME }));

      rerender(<PartyLogo name={NAME} logoSrc="https://example.com/new.png" />);

      expect(screen.getByRole("img", { name: NAME })).toHaveAttribute(
        "src",
        "https://example.com/new.png",
      );
    });
  });

  describe("given showName", () => {
    it("renders the name next to the logo", () => {
      render(<PartyLogo name={NAME} showName />);

      expect(screen.getByText(NAME)).toBeInTheDocument();
    });

    it("hides the image from assistive technology", () => {
      render(<PartyLogo name={NAME} logoSrc={SRC} showName />);

      expect(
        screen.getByTestId(PARTY_LOGO_TEST_ID).querySelector("img"),
      ).toHaveAttribute("alt", "");
      expect(screen.getAllByText(NAME)).toHaveLength(1);
    });

    it("hides the letter circle from assistive technology", () => {
      render(<PartyLogo name={NAME} showName />);

      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(screen.getByText("K").parentElement).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("given no showName", () => {
    it("names the logo with the party name", () => {
      render(<PartyLogo name={NAME} />);

      expect(screen.getByRole("img", { name: NAME })).toBeInTheDocument();
      expect(screen.queryByText(NAME)).not.toBeInTheDocument();
    });

    it("hides the fallback letter from assistive technology", () => {
      render(<PartyLogo name={NAME} />);

      expect(screen.getByText("K")).toHaveAttribute("aria-hidden", "true");
    });
  });

  describe("given each size", () => {
    it("renders large and small", () => {
      const { rerender } = render(<PartyLogo name={NAME} />);
      expect(screen.getByRole("img")).toHaveClass("size-8");

      rerender(<PartyLogo name={NAME} size="small" />);
      expect(screen.getByRole("img")).toHaveClass("size-4");
    });

    it("uses the bold large and the regular small name text", () => {
      const { rerender } = render(<PartyLogo name={NAME} showName />);
      expect(screen.getByText(NAME)).toHaveClass("font-bold", "text-base");

      rerender(<PartyLogo name={NAME} size="small" showName />);
      expect(screen.getByText(NAME)).toHaveClass("font-normal", "text-sm");
    });
  });

  describe("given a long name", () => {
    it("keeps the full name in the DOM", () => {
      const longName = "Polskie Stronnictwo Ludowe Trzecia Droga "
        .repeat(5)
        .trim();
      render(<PartyLogo name={longName} showName />);

      expect(screen.getByText(longName)).toBeInTheDocument();
    });

    it("keeps the name on one line and truncates it with an ellipsis", () => {
      render(<PartyLogo name={NAME} showName />);

      expect(screen.getByText(NAME)).toHaveClass("truncate", "min-w-0");
    });

    describe("and wrapName", () => {
      it("wraps the name instead of truncating it", () => {
        render(<PartyLogo name={NAME} showName wrapName />);

        expect(screen.getByText(NAME)).toHaveClass("wrap-break-word");
        expect(screen.getByText(NAME)).not.toHaveClass("truncate");
      });
    });
  });

  describe("given an empty name", () => {
    it("renders nothing and warns in development", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      const { container } = render(<PartyLogo name="   " logoSrc={SRC} />);

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledOnce();

      warn.mockRestore();
    });
  });
});
