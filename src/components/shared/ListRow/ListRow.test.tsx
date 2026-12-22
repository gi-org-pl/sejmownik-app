import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import type { MockInstance } from "vitest";
import { ListRow } from "./ListRow";
import {
  LIST_ROW_CONTENT_GAP_CLASS_NAMES,
  LIST_ROW_TITLE_CLASS_NAMES,
} from "./ListRow.constants";
import type { ListRowProps } from "./ListRow.types";

const TITLE = "Interpelacja nr 1234 w sprawie dostępności leków";
const DESCRIPTION = "Projekt skraca czas oczekiwania na decyzję o refundacji.";
const TAGS = ["8 paź 2026", "Posiedzenie 66", "Nr 104"];
const END_TEXT = "Odpowiedź udzielona";
const END = <span>{END_TEXT}</span>;
const TAGS_START_TEXT = "Wnioskodawca: Rada Ministrów";
const TAGS_START = <span>{TAGS_START_TEXT}</span>;
const HREF = "/glosowania/104";

const renderRow = (props: ListRowProps) =>
  render(
    <MemoryRouter>
      <ul>
        <ListRow {...props} />
      </ul>
    </MemoryRouter>,
  );

const getRow = () => screen.getAllByRole("listitem")[0];

const getTagTexts = () =>
  within(within(getRow()).getByRole("list"))
    .getAllByRole("listitem")
    .map((item) => item.textContent);

const isBefore = (first: Element, second: Element) =>
  first.compareDocumentPosition(second) === Node.DOCUMENT_POSITION_FOLLOWING;

describe("<ListRow />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
  });

  afterEach(() => {
    warn.mockRestore();
    vi.unstubAllEnvs();
  });

  describe("given size large with a description, tags and an end", () => {
    it("renders the title, the description, the tags and the end in order", () => {
      renderRow({
        title: TITLE,
        description: DESCRIPTION,
        tags: TAGS,
        end: END,
      });

      const title = screen.getByText(TITLE);
      const description = screen.getByText(DESCRIPTION);
      const end = screen.getByText(END_TEXT);

      expect(isBefore(title, description)).toBe(true);
      expect(isBefore(description, within(getRow()).getByRole("list"))).toBe(
        true,
      );
      expect(isBefore(description, end)).toBe(true);
      expect(getTagTexts()).toEqual(TAGS);
      expect(warn).not.toHaveBeenCalled();
    });

    it("uses the large title style by default", () => {
      renderRow({ title: TITLE });

      expect(screen.getByText(TITLE)).toHaveClass(
        ...LIST_ROW_TITLE_CLASS_NAMES.large.split(" "),
      );
      expect(screen.getByText(TITLE).parentElement).toHaveClass(
        LIST_ROW_CONTENT_GAP_CLASS_NAMES.large,
      );
    });

    it("renders the row as a list item with a bottom divider", () => {
      renderRow({ title: TITLE });

      expect(getRow().tagName).toBe("LI");
      expect(getRow()).toHaveClass("border-b", "last:border-b-0");
    });
  });

  describe("given size small", () => {
    it("uses the small title style and the smaller gap", () => {
      renderRow({ title: TITLE, size: "small", tags: TAGS });

      expect(screen.getByText(TITLE)).toHaveClass(
        ...LIST_ROW_TITLE_CLASS_NAMES.small.split(" "),
      );
      expect(screen.getByText(TITLE).parentElement).toHaveClass(
        LIST_ROW_CONTENT_GAP_CLASS_NAMES.small,
      );
    });

    it("renders no description even when one is forced in", () => {
      const props = {
        title: TITLE,
        size: "small",
        description: DESCRIPTION,
      } as unknown as ListRowProps;

      renderRow(props);

      expect(screen.queryByText(DESCRIPTION)).not.toBeInTheDocument();
    });
  });

  describe("given a blank description", () => {
    it("renders no description line", () => {
      renderRow({ title: TITLE, description: "   " });

      expect(screen.getByText(TITLE).nextElementSibling).toBeNull();
    });
  });

  describe("given a date", () => {
    it("renders the day and the caption before the title", () => {
      renderRow({ title: TITLE, date: { day: "12 wrz", caption: "2026" } });

      expect(screen.getByText("12 wrz")).toBeInTheDocument();
      expect(screen.getByText("2026")).toBeInTheDocument();
      expect(
        isBefore(screen.getByText("12 wrz"), screen.getByText(TITLE)),
      ).toBe(true);
    });
  });

  describe("given a date with an empty day", () => {
    it("renders no date column", () => {
      renderRow({ title: TITLE, date: { day: " ", caption: "2026" } });

      expect(screen.queryByText("2026")).not.toBeInTheDocument();
    });
  });

  describe("given tagsStart and tags", () => {
    it("renders tagsStart before the tags", () => {
      renderRow({ title: TITLE, tags: TAGS, tagsStart: TAGS_START });

      expect(
        isBefore(
          screen.getByText(TAGS_START_TEXT),
          within(getRow()).getByRole("list"),
        ),
      ).toBe(true);
    });
  });

  describe("given tagsStart without tags", () => {
    it("renders tagsStart and no tag list", () => {
      renderRow({ title: TITLE, tagsStart: TAGS_START });

      expect(screen.getByText(TAGS_START_TEXT)).toBeInTheDocument();
      expect(within(getRow()).queryByRole("list")).not.toBeInTheDocument();
    });
  });

  describe("given tagsStart with a button and href", () => {
    it("keeps the button outside the link and clickable", () => {
      const onClick = vi.fn();

      renderRow({
        title: TITLE,
        href: HREF,
        tagsStart: (
          <button type="button" onClick={onClick}>
            {TAGS_START_TEXT}
          </button>
        ),
      });

      const button = screen.getByRole("button", { name: TAGS_START_TEXT });
      fireEvent.click(button);

      expect(screen.getByRole("link", { name: TITLE })).not.toContainElement(
        button,
      );
      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("given an empty tagsStart", () => {
    it.each([null, false])("renders no tag line for %s", (tagsStart) => {
      renderRow({ title: TITLE, tagsStart });

      expect(screen.getByText(TITLE).nextElementSibling).toBeNull();
    });
  });

  describe("given no tags", () => {
    it.each<ListRowProps>([
      { title: TITLE },
      { title: TITLE, tags: [] },
      { title: TITLE, tags: ["", "   "] },
    ])("renders no tag list for %j", (props) => {
      renderRow(props);

      expect(within(getRow()).queryByRole("list")).not.toBeInTheDocument();
    });
  });

  describe("given tags with blank entries", () => {
    it("skips the blank ones", () => {
      renderRow({ title: TITLE, tags: ["8 paź 2026", " ", "Nr 104"] });

      expect(getTagTexts()).toEqual(["8 paź 2026", "Nr 104"]);
    });
  });

  describe("given no end", () => {
    it.each([
      undefined,
      null,
      false,
    ])("renders no right column for %s", (end) => {
      renderRow({ title: TITLE, end });

      expect(getRow().lastElementChild).toHaveTextContent(TITLE);
    });
  });

  describe("given href", () => {
    it("renders the title as a link to href", () => {
      renderRow({ title: TITLE, href: HREF });

      const link = screen.getByRole("link", { name: TITLE });

      expect(link).toHaveAttribute("href", HREF);
    });
  });

  describe("given no href or a blank href", () => {
    it.each([undefined, "  "])("renders no link for %j", (href) => {
      renderRow({ title: TITLE, href });

      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(screen.getByText(TITLE)).toBeInTheDocument();
    });
  });

  describe('given as="div"', () => {
    it("renders the row as a div", () => {
      const { container } = render(<ListRow title={TITLE} as="div" />);

      expect(container.firstElementChild?.tagName).toBe("DIV");
      expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    });
  });

  describe("given an empty title", () => {
    it("renders nothing and warns in development", () => {
      const { container } = render(<ListRow title="  " as="div" />);

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalledWith(
        "ListRow: empty title, nothing is rendered.",
      );
    });

    it("does not warn in production", () => {
      vi.stubEnv("DEV", false);

      render(<ListRow title="" as="div" />);

      expect(warn).not.toHaveBeenCalled();
    });
  });
});
