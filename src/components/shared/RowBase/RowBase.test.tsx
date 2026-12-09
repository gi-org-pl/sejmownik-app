import { fireEvent, render, screen, within } from "@testing-library/react";
import type { MockInstance } from "vitest";
import { RowBase } from "./RowBase";
import type { RowBaseProps } from "./RowBase.types";

const TITLE = "Interpelacja nr 1234 w sprawie dostępności leków";
const TAGS = ["Do: Ministra Zdrowia", "złożona 3.10.2026", "7 min"];
const CAPTION = "Zastępca przewodniczącego";
const VALUE = "4 200 zł / mies.";
const END_TEXT = "Odpowiedź";
const END = <span>{END_TEXT}</span>;
const LONG_TEXT = `${"Zastępca przewodniczącego komisji · ".repeat(8)}${"a".repeat(120)}`;

const renderRow = (props: RowBaseProps) =>
  render(
    <ul>
      <RowBase {...props} />
    </ul>,
  );

const getRow = () => screen.getAllByRole("listitem")[0];

const getTagTexts = () =>
  within(within(getRow()).getByRole("list"))
    .getAllByRole("listitem")
    .map((item) => item.textContent);

const EmptyEnd = () => null;

describe("<RowBase />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
  });

  afterEach(() => {
    warn.mockRestore();
    vi.unstubAllEnvs();
  });

  describe("given a title, tags and an end", () => {
    it("renders the title, every tag and the end content", () => {
      renderRow({ title: TITLE, tags: TAGS, end: END });

      expect(screen.getByText(TITLE)).toBeInTheDocument();
      expect(getTagTexts()).toEqual(TAGS);
      expect(screen.getByText(END_TEXT)).toBeInTheDocument();
      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
      expect(warn).not.toHaveBeenCalled();
    });

    it("renders the row as a list item by default", () => {
      renderRow({ title: TITLE, tags: TAGS, end: END });

      expect(getRow().tagName).toBe("LI");
      expect(getRow()).toHaveTextContent(TITLE);
    });
  });

  describe('given as="div"', () => {
    it("renders the row as a div", () => {
      const { container } = render(<RowBase title={TITLE} as="div" />);

      expect(container.firstElementChild?.tagName).toBe("DIV");
      expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    });
  });

  describe("given a title and a value, no tags", () => {
    it("renders the title and the value", () => {
      renderRow({ title: TITLE, value: VALUE });

      expect(screen.getByText(TITLE)).toBeInTheDocument();
      expect(screen.getByText(VALUE)).toBeInTheDocument();
    });

    it("renders no row of labels", () => {
      renderRow({ title: TITLE, value: VALUE });

      expect(within(getRow()).queryByRole("list")).not.toBeInTheDocument();
    });
  });

  describe("given tags and no value and no end", () => {
    it.each([
      undefined,
      null,
      false,
    ])("renders only the title and the labels for end=%j", (end) => {
      renderRow({ title: TITLE, tags: TAGS, end });

      expect(getRow().children).toHaveLength(1);
      expect(getRow()).toHaveTextContent(`${TITLE}${TAGS.join("")}`);
    });
  });

  describe("given an end that renders nothing", () => {
    it("leaves the end side empty so that it collapses", () => {
      renderRow({ title: TITLE, end: <EmptyEnd /> });

      expect(getRow().lastElementChild).toHaveClass(
        "has-[>:only-child:empty]:hidden",
      );
      expect(
        getRow().lastElementChild?.firstElementChild,
      ).toBeEmptyDOMElement();
    });
  });

  describe("given both value and end", () => {
    it("renders the value before the end content", () => {
      renderRow({ title: TITLE, value: VALUE, end: END });

      expect(
        screen
          .getByText(VALUE)
          .compareDocumentPosition(screen.getByText(END_TEXT)),
      ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    });
  });

  describe("given a caption", () => {
    it("renders the caption as plain text under the title", () => {
      renderRow({ title: TITLE, caption: CAPTION });

      expect(screen.getByText(TITLE).nextElementSibling).toBe(
        screen.getByText(CAPTION),
      );
      expect(warn).not.toHaveBeenCalled();
    });

    it("renders no row of labels", () => {
      renderRow({ title: TITLE, caption: CAPTION });

      expect(within(getRow()).queryByRole("list")).not.toBeInTheDocument();
    });

    it("keeps a long caption in the DOM in full", () => {
      renderRow({ title: TITLE, caption: LONG_TEXT });

      expect(screen.getByText(LONG_TEXT)).toBeInTheDocument();
    });
  });

  describe("given both tags and a caption", () => {
    const props = {
      title: TITLE,
      tags: TAGS,
      caption: CAPTION,
    } as unknown as RowBaseProps;

    it("renders the tags, ignores the caption and warns in development", () => {
      renderRow(props);

      expect(getTagTexts()).toEqual(TAGS);
      expect(screen.queryByText(CAPTION)).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledWith(
        "RowBase: both tags and caption given, the caption is ignored.",
      );
    });
  });

  describe("given only empty tags and a caption", () => {
    it("renders the caption without a warning", () => {
      renderRow({
        title: TITLE,
        tags: [""],
        caption: CAPTION,
      } as unknown as RowBaseProps);

      expect(screen.getByText(CAPTION)).toBeInTheDocument();
      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given an empty caption", () => {
    it.each([
      "",
      "   ",
    ])("renders no caption and warns in development for %j", (caption) => {
      renderRow({ title: TITLE, caption });

      expect(screen.getByText(TITLE).nextElementSibling).toBeNull();
      expect(warn).toHaveBeenCalledWith(
        "RowBase: empty caption, no caption is rendered.",
      );
    });
  });

  describe("given any number of tags", () => {
    const tags = ["a", "b", "c", "d", "e", "a"];

    it("renders every tag in order", () => {
      renderRow({ title: TITLE, tags });

      expect(getTagTexts()).toEqual(tags);
    });

    it("renders the tags as separate items", () => {
      renderRow({ title: TITLE, tags });

      expect(
        within(within(getRow()).getByRole("list")).getAllByRole("listitem"),
      ).toHaveLength(tags.length);
    });
  });

  describe("given empty strings among the tags", () => {
    it("drops them", () => {
      renderRow({ title: TITLE, tags: ["", TAGS[0], "   ", TAGS[1]] });

      expect(getTagTexts()).toEqual([TAGS[0], TAGS[1]]);
      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given only empty tags", () => {
    it("renders no row of labels", () => {
      renderRow({ title: TITLE, tags: ["", "   "] });

      expect(within(getRow()).queryByRole("list")).not.toBeInTheDocument();
    });
  });

  describe("given a long title", () => {
    it("keeps the full title in the DOM", () => {
      renderRow({ title: LONG_TEXT });

      expect(screen.getByText(LONG_TEXT)).toBeInTheDocument();
    });
  });

  describe("given a long value", () => {
    it("keeps the full value in the DOM", () => {
      renderRow({ title: TITLE, value: LONG_TEXT });

      expect(screen.getByText(LONG_TEXT)).toBeInTheDocument();
    });
  });

  describe("given long texts on both sides", () => {
    it("limits the title and the value to two lines", () => {
      renderRow({ title: LONG_TEXT, value: `${LONG_TEXT} zł` });

      expect(screen.getByText(LONG_TEXT)).toHaveClass("line-clamp-2");
      expect(screen.getByText(`${LONG_TEXT} zł`)).toHaveClass("line-clamp-2");
    });
  });

  describe("given a long caption", () => {
    it("limits the caption to two lines", () => {
      renderRow({ title: TITLE, caption: LONG_TEXT });

      expect(screen.getByText(LONG_TEXT)).toHaveClass("line-clamp-2");
    });
  });

  describe("given an empty value", () => {
    it.each([
      "",
      "   ",
    ])("renders no value and warns in development for %j", (value) => {
      renderRow({ title: TITLE, value });

      expect(getRow().children).toHaveLength(1);
      expect(warn).toHaveBeenCalledWith(
        "RowBase: empty value, no value is rendered.",
      );
    });
  });

  describe("given no title", () => {
    it.each([
      "",
      "   ",
      undefined,
    ])("renders nothing and warns in development for %j", (title) => {
      render(<RowBase title={title as string} value={VALUE} />);

      expect(screen.queryByText(VALUE)).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledWith(
        "RowBase: empty title, nothing is rendered.",
      );
    });
  });

  describe("outside development", () => {
    it("does not warn", () => {
      vi.stubEnv("DEV", false);

      renderRow({ title: "", value: "" });

      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("on Desktop and on Mobile", () => {
    it("renders the same content in the same reading order", () => {
      renderRow({ title: TITLE, tags: TAGS, value: VALUE, end: END });

      expect(getRow().textContent).toBe(
        `${TITLE}${TAGS.join("")}${VALUE}${END_TEXT}`,
      );
    });
  });

  describe("when the user clicks the row", () => {
    it("does nothing: the row is not interactive", () => {
      const { container } = renderRow({ title: TITLE, tags: TAGS });
      const before = container.innerHTML;

      fireEvent.click(getRow());

      expect(container.innerHTML).toBe(before);
      expect(
        container.querySelector("a, button, [tabindex], [role]"),
      ).not.toBeInTheDocument();
    });
  });
});
