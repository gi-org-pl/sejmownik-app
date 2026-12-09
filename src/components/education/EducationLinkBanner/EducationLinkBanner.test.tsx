import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import type { MockInstance } from "vitest";
import { EducationLinkBanner } from "./EducationLinkBanner";
import type { EducationLinkBannerProps } from "./EducationLinkBanner.types";

const TITLE = "Co oznacza „bunt” w klubie?";
const DESCRIPTION =
  "Dyscyplina klubowa, głosowanie sumienia, wstrzymanie się. Wyjaśniamy na przykładach.";
const HREF = "/zrozum/bunt";

const renderBanner = (props: Partial<EducationLinkBannerProps> = {}) =>
  render(
    <MemoryRouter>
      <EducationLinkBanner
        title={TITLE}
        description={DESCRIPTION}
        href={HREF}
        {...props}
      />
    </MemoryRouter>,
  );

describe("<EducationLinkBanner />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
  });

  afterEach(() => {
    warn.mockRestore();
    vi.unstubAllEnvs();
  });

  describe("given title, description and href", () => {
    it("renders one link to href", () => {
      renderBanner();

      expect(screen.getAllByRole("link")).toHaveLength(1);
      expect(screen.getByRole("link")).toHaveAttribute("href", HREF);
      expect(warn).not.toHaveBeenCalled();
    });

    it("names the link by the title", () => {
      renderBanner();

      expect(screen.getByRole("link")).toHaveAccessibleName(TITLE);
    });

    it("renders the description", () => {
      renderBanner();

      expect(screen.getByText(DESCRIPTION)).toBeInTheDocument();
      expect(screen.getByRole("link")).toHaveAccessibleDescription(DESCRIPTION);
    });

    it("renders the arrow as a decorative element", () => {
      renderBanner();

      const link = screen.getByRole("link");
      expect(link.lastElementChild).toHaveAttribute("aria-hidden", "true");
      expect(link.querySelector("a, button, [tabindex]")).toBeNull();
    });
  });

  describe("given an external href", () => {
    it("renders a plain anchor that opens in the same tab", () => {
      const href = "https://www.sejm.gov.pl";
      render(
        <EducationLinkBanner
          title={TITLE}
          description={DESCRIPTION}
          href={href}
        />,
      );

      expect(screen.getByRole("link", { name: TITLE })).toHaveAttribute(
        "href",
        href,
      );
      expect(screen.getByRole("link")).not.toHaveAttribute("target");
    });
  });

  describe("when the banner is focused with the keyboard", () => {
    it("shows a focus indicator on the link", () => {
      renderBanner();
      const link = screen.getByRole("link");

      link.focus();

      expect(link).toHaveFocus();
      expect(link).toHaveClass("focus-visible:outline-2");
    });
  });

  describe("given a missing prop", () => {
    it.each([
      { title: "" },
      { description: "" },
      { href: "" },
      { title: "   " },
      { description: "   " },
      { href: "   " },
      { title: undefined },
      { description: undefined },
      { href: undefined },
    ])("renders nothing when title, description or href is missing: %o", (props) => {
      const { container } = renderBanner(props);

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledTimes(1);
    });

    it("does not warn outside development", () => {
      vi.stubEnv("DEV", false);

      renderBanner({ href: "" });

      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given a long title and description", () => {
    it("keeps the full text in the DOM", () => {
      const title = "Co oznacza bunt w klubie parlamentarnym? "
        .repeat(8)
        .trim();
      const description = "Dyscyplina klubowa i sumienie. ".repeat(20).trim();

      renderBanner({ title, description });

      expect(screen.getByText(title)).toBeInTheDocument();
      expect(screen.getByText(description)).toBeInTheDocument();
    });
  });
});
