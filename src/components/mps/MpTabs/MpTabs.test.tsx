import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router";
import { MpTabs } from "./MpTabs";
import type { MpTab, MpTabsProps } from "./MpTabs.types";

const TABS: MpTab[] = [
  { id: "overview", label: "Przegląd", href: "/poslowie/1" },
  { id: "votings", label: "Głosowania", href: "/poslowie/1/glosowania" },
  { id: "speeches", label: "Wystąpienia", href: "/poslowie/1/wystapienia" },
  { id: "contact", label: "Kontakt", href: "/poslowie/1/kontakt" },
];

const NAV_NAME = "Zakładki profilu posła";

const LocationProbe = () => (
  <p data-testid="location">{useLocation().pathname}</p>
);

const renderTabs = (
  props: Partial<MpTabsProps> = {},
  initialPath = "/poslowie/1/glosowania",
) =>
  render(
    <I18nProvider i18n={i18n}>
      <MemoryRouter initialEntries={[initialPath]}>
        <MpTabs tabs={TABS} activeId="votings" {...props} />
        <LocationProbe />
      </MemoryRouter>
    </I18nProvider>,
  );

const getLink = (name: string) => screen.getByRole("link", { name });

describe("<MpTabs />", () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
  });

  afterEach(() => {
    warn.mockRestore();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  describe("given tabs and an activeId", () => {
    it("renders a navigation with one link per tab, in order", () => {
      renderTabs();

      const nav = screen.getByRole("navigation", { name: NAV_NAME });
      const links = within(nav).getAllByRole("link");

      expect(links.map((link) => link.textContent)).toEqual(
        TABS.map((tab) => tab.label),
      );
      expect(within(nav).getAllByRole("listitem")).toHaveLength(TABS.length);
      expect(warn).not.toHaveBeenCalled();
    });

    it("marks the active tab with aria-current page", () => {
      renderTabs();

      expect(getLink("Głosowania")).toHaveAttribute("aria-current", "page");
      expect(getLink("Przegląd")).not.toHaveAttribute("aria-current");
      expect(getLink("Wystąpienia")).not.toHaveAttribute("aria-current");
      expect(getLink("Kontakt")).not.toHaveAttribute("aria-current");
    });

    it("draws the indicator only under the active tab", () => {
      renderTabs({ activeId: "contact" });

      expect(screen.getAllByTestId("mp-tabs-indicator")).toHaveLength(1);
      expect(getLink("Kontakt")).toContainElement(
        screen.getByTestId("mp-tabs-indicator"),
      );
    });

    it("takes the active tab from activeId, not from the URL", () => {
      renderTabs({ activeId: "overview" });

      expect(getLink("Przegląd")).toHaveAttribute("aria-current", "page");
      expect(getLink("Głosowania")).not.toHaveAttribute("aria-current");
    });

    it("points each link to its href", () => {
      renderTabs();

      for (const tab of TABS) {
        expect(getLink(tab.label)).toHaveAttribute("href", tab.href);
      }
    });

    it("shows a keyboard focus outline inside each link", () => {
      renderTabs();

      expect(getLink("Przegląd")).toHaveClass(
        "focus-visible:outline-2",
        "focus-visible:-outline-offset-2",
      );
    });
  });

  describe("when a tab is clicked", () => {
    it("navigates to its href", () => {
      renderTabs();

      fireEvent.click(getLink("Kontakt"));

      expect(screen.getByTestId("location")).toHaveTextContent(
        "/poslowie/1/kontakt",
      );
    });

    it("stays on the page for the active tab", () => {
      renderTabs();

      fireEvent.click(getLink("Głosowania"));

      expect(screen.getByTestId("location")).toHaveTextContent(
        "/poslowie/1/glosowania",
      );
    });
  });

  describe("given an activeId that matches no tab", () => {
    it("marks no tab and warns in development", () => {
      renderTabs({ activeId: "missing" });

      for (const link of screen.getAllByRole("link")) {
        expect(link).not.toHaveAttribute("aria-current");
      }
      expect(screen.queryByTestId("mp-tabs-indicator")).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledWith(
        'MpTabs: no tab matches activeId "missing".',
      );
    });
  });

  describe("given empty tabs", () => {
    it("renders nothing and warns in development", () => {
      renderTabs({ tabs: [] });

      expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledTimes(1);
      expect(warn).toHaveBeenCalledWith(
        "MpTabs: empty tabs, nothing is rendered.",
      );
    });
  });

  describe("given a tab with an empty label or href", () => {
    it("skips it and renders the others", () => {
      renderTabs({
        tabs: [
          ...TABS,
          { id: "committees", label: "  ", href: "/poslowie/1/komisje" },
          { id: "expenses", label: "Wydatki", href: "" },
        ],
      });

      expect(screen.getAllByRole("link")).toHaveLength(TABS.length);
      expect(
        screen.queryByRole("link", { name: "Wydatki" }),
      ).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledWith(
        "MpTabs: tabs with an empty label or href are skipped.",
      );
    });

    it("renders nothing when no tab is left", () => {
      renderTabs({ tabs: [{ id: "votings", label: "", href: "" }] });

      expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledWith(
        "MpTabs: tabs with an empty label or href are skipped.",
      );
    });
  });

  describe("given a production build", () => {
    it("does not warn", () => {
      vi.stubEnv("DEV", false);

      renderTabs({ tabs: [] });

      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given more tabs than fit", () => {
    const mockPositions = (activeLeft: number) => {
      vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
        function (this: Element) {
          return this.tagName === "UL"
            ? new DOMRect(0, 0, 300, 45)
            : new DOMRect(activeLeft, 0, 100, 43);
        },
      );
    };

    const renderScrolledTo = (activeLeft: number, scrollLeft: number) => {
      mockPositions(activeLeft);
      const setScrollLeft = vi.fn();
      vi.spyOn(Element.prototype, "scrollLeft", "get").mockReturnValue(
        scrollLeft,
      );
      vi.spyOn(Element.prototype, "scrollLeft", "set").mockImplementation(
        setScrollLeft,
      );
      renderTabs();
      return setScrollLeft;
    };

    it("keeps all tabs in the DOM in a scrollable row", () => {
      renderTabs();

      expect(screen.getAllByRole("link")).toHaveLength(TABS.length);
      expect(screen.getByRole("list")).toHaveClass("flex", "overflow-x-auto");
      for (const item of screen.getAllByRole("listitem")) {
        expect(item).toHaveClass("shrink-0");
      }
    });

    it("scrolls the row right to an active tab past the right edge", () => {
      const setScrollLeft = renderScrolledTo(450, 0);

      expect(setScrollLeft).toHaveBeenCalledWith(250);
    });

    it("scrolls the row left to an active tab past the left edge", () => {
      const setScrollLeft = renderScrolledTo(-120, 200);

      expect(setScrollLeft).toHaveBeenCalledWith(80);
    });

    it("scrolls to an active tab that arrives after the first render", () => {
      mockPositions(450);
      const setScrollLeft = vi.fn();
      vi.spyOn(Element.prototype, "scrollLeft", "get").mockReturnValue(0);
      vi.spyOn(Element.prototype, "scrollLeft", "set").mockImplementation(
        setScrollLeft,
      );
      const renderWith = (tabs: MpTab[]) => (
        <I18nProvider i18n={i18n}>
          <MemoryRouter>
            <MpTabs tabs={tabs} activeId="contact" />
          </MemoryRouter>
        </I18nProvider>
      );
      const { rerender } = render(renderWith(TABS.slice(0, 2)));
      expect(setScrollLeft).not.toHaveBeenCalled();

      rerender(renderWith(TABS));

      expect(setScrollLeft).toHaveBeenCalledWith(250);
    });

    it("leaves the row alone when the active tab is visible", () => {
      const setScrollLeft = renderScrolledTo(100, 0);

      expect(setScrollLeft).not.toHaveBeenCalled();
    });
  });
});
