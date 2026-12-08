import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { SourceLink } from "./SourceLink";
import type { SourceLinkProps } from "./SourceLink.types";

const TEXT = "Źródło: druk nr 2644, api.sejm.gov.pl";
const HREF = "https://api.sejm.gov.pl/sejm/term10/prints/2644";

const renderSourceLink = (props: Partial<SourceLinkProps> = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <SourceLink text={TEXT} {...props} />
    </I18nProvider>,
  );

describe("<SourceLink />", () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
  });

  afterEach(() => {
    warn.mockRestore();
    vi.unstubAllEnvs();
  });

  describe("given text and href", () => {
    it("renders a link to href with the text", () => {
      renderSourceLink({ href: HREF });

      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("href", HREF);
      expect(link).toHaveTextContent(TEXT);
      expect(warn).not.toHaveBeenCalled();
    });

    it("opens in a new tab with rel noopener noreferrer", () => {
      renderSourceLink({ href: HREF });

      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("states the new tab for assistive technology", () => {
      renderSourceLink({ href: HREF });

      expect(
        screen.getByRole("link", {
          name: `${TEXT} otwiera się w nowej karcie`,
        }),
      ).toBeInTheDocument();
      expect(screen.getByText("otwiera się w nowej karcie")).toHaveClass(
        "sr-only",
      );
    });

    it("hides the icon from assistive technology", () => {
      const { container } = renderSourceLink({ href: HREF });

      expect(
        container.querySelector("[aria-hidden='true']"),
      ).toBeInTheDocument();
    });
  });

  describe("given text and no href", () => {
    it("renders plain text that is not focusable", () => {
      const { container } = renderSourceLink();

      expect(screen.getByText(TEXT)).toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(container.querySelector("a, [tabindex]")).not.toBeInTheDocument();
      expect(
        screen.queryByText("otwiera się w nowej karcie"),
      ).not.toBeInTheDocument();
      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given an href that is not an absolute http(s) URL", () => {
    it.each([
      "",
      "/druki/2644",
      "api.sejm.gov.pl",
      "ftp://api.sejm.gov.pl",
      "javascript:alert(1)",
      "https://",
    ])("renders plain text and warns in development for %j", (href) => {
      renderSourceLink({ href });

      expect(screen.getByText(TEXT)).toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledOnce();
    });
  });

  describe("given a long text", () => {
    it("keeps the full text in the DOM", () => {
      const text = "Źródło: sprawozdanie komisji, ".repeat(10).trim();

      renderSourceLink({ text });

      expect(screen.getByText(text)).toBeInTheDocument();
    });
  });

  describe("given an empty text", () => {
    it.each(["", "   "])("renders nothing and warns for %j", (text) => {
      const { container } = renderSourceLink({ text, href: HREF });

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledOnce();
    });
  });

  describe("given a production build", () => {
    it("does not warn", () => {
      vi.stubEnv("DEV", false);

      renderSourceLink({ text: "" });

      expect(warn).not.toHaveBeenCalled();
    });
  });
});
