import { render, screen } from "@testing-library/react";
import type { MockInstance } from "vitest";
import { INTERPELLATION_STATUS_ICON_TEST_ID } from "../InterpellationStatusIcon/InterpellationStatusIcon.constants";
import { InterpellationStatus } from "./InterpellationStatus";
import type { InterpellationStatusName } from "./InterpellationStatus.types";

const CASES: [InterpellationStatusName, string][] = [
  ["positive", "Odpowiedź"],
  ["partial", "Odpowiedź częściowa"],
  ["negative", "Odmowa"],
  ["pending", "Zostało 9 dni"],
  ["overdue", "Po terminie o 29 dni"],
];
const LONG_LABEL =
  "Odpowiedź częściowa, uzupełnienie zapowiedziane po zakończeniu kontroli w ministerstwie";

describe("<InterpellationStatus />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
  });

  afterEach(() => {
    warn.mockRestore();
    vi.unstubAllEnvs();
  });

  describe("given each status", () => {
    it.each(CASES)("renders the label as text for %s", (status, label) => {
      render(<InterpellationStatus status={status} label={label} />);

      expect(screen.getByText(label)).toBeInTheDocument();
      expect(warn).not.toHaveBeenCalled();
    });

    it("renders a different decorative icon for each status", () => {
      const icons = CASES.map(([status, label]) => {
        const { unmount } = render(
          <InterpellationStatus status={status} label={label} />,
        );
        const markup = screen.getByTestId(
          INTERPELLATION_STATUS_ICON_TEST_ID,
        ).outerHTML;
        unmount();
        return markup;
      });

      expect(new Set(icons).size).toBe(CASES.length);
    });
  });

  describe("given any status", () => {
    it.each(CASES)("marks the %s icon aria-hidden", (status, label) => {
      render(<InterpellationStatus status={status} label={label} />);

      expect(
        screen.getByTestId(INTERPELLATION_STATUS_ICON_TEST_ID),
      ).toHaveAttribute("aria-hidden", "true");
    });

    it("reads the label once", () => {
      const { container } = render(
        <InterpellationStatus status="positive" label="Odpowiedź" />,
      );

      expect(screen.getAllByText("Odpowiedź")).toHaveLength(1);
      expect(container).toHaveTextContent(/^Odpowiedź$/);
    });

    it("renders no focusable elements", () => {
      const { container } = render(
        <InterpellationStatus status="negative" label="Odmowa" />,
      );

      expect(
        container.querySelector("a, button, input, [tabindex]"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a long label", () => {
    it("keeps the full label in the DOM", () => {
      render(<InterpellationStatus status="partial" label={LONG_LABEL} />);

      expect(screen.getByText(LONG_LABEL)).toBeInTheDocument();
    });
  });

  describe("given an empty label", () => {
    it.each(["", "   "])("renders nothing and warns for %j", (label) => {
      const { container } = render(
        <InterpellationStatus status="positive" label={label} />,
      );

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledWith(
        "InterpellationStatus: empty label, nothing is rendered.",
      );
    });
  });

  describe("given an unknown status", () => {
    it.each([
      "unknown",
      "toString",
    ])("renders the label without an icon and warns for %s", (status) => {
      render(
        <InterpellationStatus
          status={status as InterpellationStatusName}
          label="Odpowiedź"
        />,
      );

      expect(screen.getByText("Odpowiedź")).toBeInTheDocument();
      expect(
        screen.queryByTestId(INTERPELLATION_STATUS_ICON_TEST_ID),
      ).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledWith(
        `InterpellationStatus: unknown status "${status}", no icon is rendered.`,
      );
    });
  });

  describe("given a production build", () => {
    it("does not warn", () => {
      vi.stubEnv("DEV", false);

      render(<InterpellationStatus status="positive" label="" />);

      expect(warn).not.toHaveBeenCalled();
    });
  });
});
