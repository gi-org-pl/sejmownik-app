import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen, within } from "@testing-library/react";
import { BillChangeList } from "./BillChangeList";
import type { BillChangeListProps } from "./BillChangeList.types";

const PARAGRAPHS = [
  "Artyści zawodowi o niskich dochodach dostaną z budżetu państwa dopłatę do składek.",
  "Żeby z niej skorzystać, trzeba będzie mieć status artysty zawodowego.",
];

const AUDIENCES = [
  { label: "Artyści zawodowi", count: 60_000 },
  { label: "Twórcy ludowi" },
];

const renderList = (props: Partial<BillChangeListProps> = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <BillChangeList paragraphs={PARAGRAPHS} {...props} />
    </I18nProvider>,
  );

describe("<BillChangeList />", () => {
  it("renders each paragraph", () => {
    renderList({ paragraphs: [...PARAGRAPHS, "Trzeci akapit."] });

    for (const text of [...PARAGRAPHS, "Trzeci akapit."]) {
      expect(screen.getByText(text).tagName).toBe("P");
    }
  });

  describe("given blank and padded paragraphs", () => {
    it("renders only the non-blank ones, trimmed", () => {
      const { container } = renderList({
        paragraphs: ["  Pierwszy.  ", "", "Drugi."],
        showAiNote: false,
      });

      const items = container.querySelectorAll("p");
      expect(items).toHaveLength(2);
      expect(items[0]).toHaveTextContent(/^Pierwszy\.$/);
      expect(items[1]).toHaveTextContent("Drugi.");
    });
  });

  describe("given audiences", () => {
    it('renders "Kogo dotyczy" and static tags with counts', () => {
      renderList({ audiences: AUDIENCES });

      expect(
        screen.getByRole("heading", { level: 3, name: "Kogo dotyczy" }),
      ).toBeInTheDocument();
      const items = within(screen.getByRole("list")).getAllByRole("listitem");
      expect(items).toHaveLength(2);
      expect(items[0]).toHaveTextContent("Artyści zawodowi, 60 000");
      expect(items[1]).toHaveTextContent("Twórcy ludowi");
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("skips tags with a blank label", () => {
      renderList({ audiences: [{ label: "  " }, AUDIENCES[1]] });

      expect(screen.getAllByRole("listitem")).toHaveLength(1);
    });
  });

  describe("given a heading level", () => {
    it("renders the label at that level", () => {
      renderList({ audiences: AUDIENCES, headingLevel: 4 });

      expect(
        screen.getByRole("heading", { level: 4, name: "Kogo dotyczy" }),
      ).toBeInTheDocument();
    });
  });

  describe.each([
    ["no", undefined],
    ["empty", []],
    ["only blank", [{ label: " " }]],
  ])("given %s audiences", (_, audiences) => {
    it("omits the block", () => {
      renderList({ audiences });

      expect(screen.queryByText("Kogo dotyczy")).not.toBeInTheDocument();
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
  });

  describe("given showAiNote default", () => {
    it("renders the AiNote", () => {
      renderList();

      expect(screen.getByRole("note")).toBeInTheDocument();
    });
  });

  describe("given showAiNote false", () => {
    it("renders no AiNote", () => {
      renderList({ showAiNote: false });

      expect(screen.queryByRole("note")).not.toBeInTheDocument();
    });
  });

  describe.each([
    ["no", []],
    ["only blank", ["", "  "]],
  ])("given %s paragraphs", (_, paragraphs) => {
    it("renders nothing", () => {
      const { container } = renderList({ paragraphs, audiences: AUDIENCES });

      expect(container).toBeEmptyDOMElement();
    });
  });
});
