import { render, screen } from "@testing-library/react";
import type { MockInstance } from "vitest";
import { RowKind } from "./RowKind";
import { ROW_KIND_ICON_TEST_ID } from "./RowKind.constants";
import type { RowKindName } from "./RowKind.types";

const CASES: [RowKindName, string][] = [
  ["debate", "Debata"],
  ["statement", "Oświadczenie"],
  ["question", "Pytanie"],
  ["procedural", "Sprawa formalna"],
];
const LONG_LABEL =
  "Sprawa formalna dotycząca przerwy w obradach i zwołania Konwentu Seniorów";

describe("<RowKind />", () => {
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
      render(<RowKind kind={kind} label={label} />);

      expect(screen.getByText(label)).toBeInTheDocument();
      expect(warn).not.toHaveBeenCalled();
    });

    it("renders a different decorative icon for each kind", () => {
      const icons = CASES.map(([kind, label]) => {
        const { unmount } = render(<RowKind kind={kind} label={label} />);
        const markup = screen.getByTestId(ROW_KIND_ICON_TEST_ID).outerHTML;
        unmount();
        return markup;
      });

      expect(new Set(icons).size).toBe(CASES.length);
    });
  });

  describe("given any kind", () => {
    it.each(CASES)("marks the %s icon aria-hidden", (kind, label) => {
      render(<RowKind kind={kind} label={label} />);

      expect(screen.getByTestId(ROW_KIND_ICON_TEST_ID)).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("reads the label once", () => {
      const { container } = render(<RowKind kind="debate" label="Debata" />);

      expect(screen.getAllByText("Debata")).toHaveLength(1);
      expect(container).toHaveTextContent(/^Debata$/);
    });

    it("renders no focusable elements", () => {
      const { container } = render(<RowKind kind="question" label="Pytanie" />);

      expect(
        container.querySelector("a, button, input, [tabindex]"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a long label", () => {
    it("keeps the full label in the DOM", () => {
      render(<RowKind kind="procedural" label={LONG_LABEL} />);

      expect(screen.getByText(LONG_LABEL)).toBeInTheDocument();
    });
  });

  describe("given an empty label", () => {
    it.each(["", "   "])("renders nothing and warns for %j", (label) => {
      const { container } = render(<RowKind kind="debate" label={label} />);

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledWith(
        "RowKind: empty label, nothing is rendered.",
      );
    });
  });

  describe("given an unknown kind", () => {
    it.each([
      "unknown",
      "toString",
    ])("renders the label without an icon and warns for %s", (kind) => {
      render(<RowKind kind={kind as RowKindName} label="Korekta" />);

      expect(screen.getByText("Korekta")).toBeInTheDocument();
      expect(
        screen.queryByTestId(ROW_KIND_ICON_TEST_ID),
      ).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledWith(
        `RowKind: unknown kind "${kind}", no icon is rendered.`,
      );
    });
  });

  describe("given a production build", () => {
    it("does not warn", () => {
      vi.stubEnv("DEV", false);

      render(<RowKind kind="debate" label="" />);

      expect(warn).not.toHaveBeenCalled();
    });
  });
});
