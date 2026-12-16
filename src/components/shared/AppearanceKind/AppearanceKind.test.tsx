import { render, screen } from "@testing-library/react";
import type { MockInstance } from "vitest";
import { APPEARANCE_KIND_ICON_TEST_ID } from "../AppearanceKindIcon/AppearanceKindIcon.constants";
import { AppearanceKind } from "./AppearanceKind";
import type { AppearanceKindName } from "./AppearanceKind.types";

const CASES: [AppearanceKindName, string][] = [
  ["debate", "Debata"],
  ["statement", "Oświadczenie"],
  ["question", "Pytanie"],
  ["procedural", "Sprawa formalna"],
];
const LONG_LABEL =
  "Sprawa formalna dotycząca przerwy w obradach i zwołania Konwentu Seniorów";

describe("<AppearanceKind />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
  });

  afterEach(() => {
    warn.mockRestore();
    vi.unstubAllEnvs();
  });

  describe("given each kind", () => {
    it.each(CASES)("renders the label as text for %s", (kind, label) => {
      render(<AppearanceKind kind={kind} label={label} />);

      expect(screen.getByText(label)).toBeInTheDocument();
      expect(warn).not.toHaveBeenCalled();
    });

    it("renders a different decorative icon for each kind", () => {
      const icons = CASES.map(([kind, label]) => {
        const { unmount } = render(
          <AppearanceKind kind={kind} label={label} />,
        );
        const markup = screen.getByTestId(
          APPEARANCE_KIND_ICON_TEST_ID,
        ).outerHTML;
        unmount();
        return markup;
      });

      expect(new Set(icons).size).toBe(CASES.length);
    });
  });

  describe("given any kind", () => {
    it.each(CASES)("marks the %s icon aria-hidden", (kind, label) => {
      render(<AppearanceKind kind={kind} label={label} />);

      expect(screen.getByTestId(APPEARANCE_KIND_ICON_TEST_ID)).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("reads the label once", () => {
      const { container } = render(
        <AppearanceKind kind="debate" label="Debata" />,
      );

      expect(screen.getAllByText("Debata")).toHaveLength(1);
      expect(container).toHaveTextContent(/^Debata$/);
    });

    it("renders no focusable elements", () => {
      const { container } = render(
        <AppearanceKind kind="question" label="Pytanie" />,
      );

      expect(
        container.querySelector("a, button, input, [tabindex]"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a long label", () => {
    it("keeps the full label in the DOM", () => {
      render(<AppearanceKind kind="procedural" label={LONG_LABEL} />);

      expect(screen.getByText(LONG_LABEL)).toBeInTheDocument();
    });
  });

  describe("given an empty label", () => {
    it.each(["", "   "])("renders nothing and warns for %j", (label) => {
      const { container } = render(
        <AppearanceKind kind="debate" label={label} />,
      );

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledWith(
        "AppearanceKind: empty label, nothing is rendered.",
      );
    });
  });

  describe("given an unknown kind", () => {
    it.each([
      "unknown",
      "toString",
    ])("renders the label without an icon and warns for %s", (kind) => {
      render(
        <AppearanceKind kind={kind as AppearanceKindName} label="Korekta" />,
      );

      expect(screen.getByText("Korekta")).toBeInTheDocument();
      expect(
        screen.queryByTestId(APPEARANCE_KIND_ICON_TEST_ID),
      ).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledWith(
        `AppearanceKind: unknown kind "${kind}", no icon is rendered.`,
      );
    });
  });

  describe("given a production build", () => {
    it("does not warn", () => {
      vi.stubEnv("DEV", false);

      render(<AppearanceKind kind="debate" label="" />);

      expect(warn).not.toHaveBeenCalled();
    });
  });
});
