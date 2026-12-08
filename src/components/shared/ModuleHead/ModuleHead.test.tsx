import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import type { MockInstance } from "vitest";
import { ModuleHead } from "./ModuleHead";
import type { ModuleHeadProps } from "./ModuleHead.types";

const TITLE = "Wydatki";
const LONG_TITLE =
  "Wydatki biura poselskiego oraz sprawozdania z wykorzystania ryczałtu w bieżącej kadencji Sejmu";
const DEFAULT_INFO_LABEL = "Co to znaczy?";

const renderModuleHead = (props: Partial<ModuleHeadProps> = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <ModuleHead title={TITLE} {...props} />
    </I18nProvider>,
  );

describe("<ModuleHead />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
  });

  afterEach(() => {
    warn.mockRestore();
    vi.unstubAllEnvs();
  });

  describe("given a title", () => {
    it("renders the title as a heading", () => {
      renderModuleHead();

      expect(screen.getByRole("heading", { name: TITLE })).toBeInTheDocument();
      expect(warn).not.toHaveBeenCalled();
    });

    it("renders a level 3 heading by default", () => {
      renderModuleHead();

      expect(
        screen.getByRole("heading", { level: 3, name: TITLE }),
      ).toBeInTheDocument();
    });

    it.each([
      ["h2", 2],
      ["h3", 3],
      ["h4", 4],
    ] as const)("renders at the level given by as=%s", (as, level) => {
      renderModuleHead({ as });

      expect(
        screen.getByRole("heading", { level, name: TITLE }),
      ).toBeInTheDocument();
    });
  });

  describe("given no onInfoClick", () => {
    it("renders no info button", () => {
      renderModuleHead({ infoLabel: "Skąd te kwoty?" });

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given onInfoClick", () => {
    it("renders an info button with an accessible name", () => {
      renderModuleHead({ onInfoClick: vi.fn() });

      expect(
        screen.getByRole("button", { name: DEFAULT_INFO_LABEL }),
      ).toHaveAttribute("type", "button");
    });

    it("hides the visible letter from assistive technology", () => {
      renderModuleHead({ onInfoClick: vi.fn() });

      expect(screen.getByText("i")).toHaveAttribute("aria-hidden", "true");
    });

    it("uses infoLabel as the name when given", () => {
      renderModuleHead({ onInfoClick: vi.fn(), infoLabel: "Skąd te kwoty?" });

      expect(
        screen.getByRole("button", { name: "Skąd te kwoty?" }),
      ).toBeInTheDocument();
    });

    it("falls back to the default name when infoLabel is blank", () => {
      renderModuleHead({ onInfoClick: vi.fn(), infoLabel: "   " });

      expect(
        screen.getByRole("button", { name: DEFAULT_INFO_LABEL }),
      ).toBeInTheDocument();
    });
  });

  describe("when the user clicks the info button", () => {
    it("calls onInfoClick once", () => {
      const onInfoClick = vi.fn();
      renderModuleHead({ onInfoClick });

      fireEvent.click(screen.getByRole("button", { name: DEFAULT_INFO_LABEL }));

      expect(onInfoClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a long title", () => {
    it("keeps the full title in the DOM", () => {
      renderModuleHead({ title: LONG_TITLE });

      expect(
        screen.getByRole("heading", { name: LONG_TITLE }),
      ).toBeInTheDocument();
    });
  });

  describe("given an empty title", () => {
    it.each([
      "",
      "   ",
    ])("renders nothing and warns in development for %j", (title) => {
      const { container } = renderModuleHead({ title, onInfoClick: vi.fn() });

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledWith(
        "ModuleHead: empty title, nothing is rendered.",
      );
    });

    it("does not warn outside development", () => {
      vi.stubEnv("DEV", false);

      const { container } = renderModuleHead({ title: "" });

      expect(container).toBeEmptyDOMElement();
      expect(warn).not.toHaveBeenCalled();
    });
  });
});
