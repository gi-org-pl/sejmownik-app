import { render, screen } from "@testing-library/react";
import type { MockInstance } from "vitest";
import { RowStatus } from "./RowStatus";
import { ROW_STATUS_ICON_TEST_ID } from "./RowStatus.constants";
import type { RowStatusTone } from "./RowStatus.types";

const CASES: [RowStatusTone, string][] = [
  ["positive", "Odpowiedź"],
  ["partial", "Odpowiedź częściowa"],
  ["negative", "Odmowa"],
  ["pending", "Zostało 9 dni"],
  ["overdue", "Po terminie o 29 dni"],
];
const LONG_LABEL =
  "Odpowiedź częściowa, uzupełnienie zapowiedziane po zakończeniu kontroli w ministerstwie";

describe("<RowStatus />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
  });

  afterEach(() => {
    warn.mockRestore();
    vi.unstubAllEnvs();
  });

  describe("given each tone", () => {
    it.each(CASES)("renders the label as text for %s", (tone, label) => {
      render(<RowStatus tone={tone} label={label} />);

      expect(screen.getByText(label)).toBeInTheDocument();
      expect(warn).not.toHaveBeenCalled();
    });

    it("renders a different decorative icon for each tone", () => {
      const icons = CASES.map(([tone, label]) => {
        const { unmount } = render(<RowStatus tone={tone} label={label} />);
        const markup = screen.getByTestId(ROW_STATUS_ICON_TEST_ID).outerHTML;
        unmount();
        return markup;
      });

      expect(new Set(icons).size).toBe(CASES.length);
    });
  });

  describe("given any tone", () => {
    it.each(CASES)("marks the %s icon aria-hidden", (tone, label) => {
      render(<RowStatus tone={tone} label={label} />);

      expect(screen.getByTestId(ROW_STATUS_ICON_TEST_ID)).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("reads the label once", () => {
      const { container } = render(
        <RowStatus tone="positive" label="Odpowiedź" />,
      );

      expect(screen.getAllByText("Odpowiedź")).toHaveLength(1);
      expect(container).toHaveTextContent(/^Odpowiedź$/);
    });

    it("renders no focusable elements", () => {
      const { container } = render(
        <RowStatus tone="negative" label="Odmowa" />,
      );

      expect(
        container.querySelector("a, button, input, [tabindex]"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a long label", () => {
    it("keeps the full label in the DOM", () => {
      render(<RowStatus tone="partial" label={LONG_LABEL} />);

      expect(screen.getByText(LONG_LABEL)).toBeInTheDocument();
    });
  });

  describe("given an empty label", () => {
    it.each(["", "   "])("renders nothing and warns for %j", (label) => {
      const { container } = render(<RowStatus tone="positive" label={label} />);

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledWith(
        "RowStatus: empty label, nothing is rendered.",
      );
    });
  });

  describe("given an unknown tone", () => {
    it.each([
      "unknown",
      "toString",
    ])("renders the label without an icon and warns for %s", (tone) => {
      render(<RowStatus tone={tone as RowStatusTone} label="Odpowiedź" />);

      expect(screen.getByText("Odpowiedź")).toBeInTheDocument();
      expect(
        screen.queryByTestId(ROW_STATUS_ICON_TEST_ID),
      ).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledWith(
        `RowStatus: unknown tone "${tone}", no icon is rendered.`,
      );
    });
  });

  describe("given a production build", () => {
    it("does not warn", () => {
      vi.stubEnv("DEV", false);

      render(<RowStatus tone="positive" label="" />);

      expect(warn).not.toHaveBeenCalled();
    });
  });
});
