import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen, within } from "@testing-library/react";
import { ClubVoteList } from "./ClubVoteList";
import type { ClubVoteListClub } from "./ClubVoteList.types";

const KO: ClubVoteListClub = {
  id: "ko",
  name: "Koalicja Obywatelska",
  logoSrc: "/logos/ko.png",
  votes: { yes: 151, no: 0, abstain: 0, absent: 6 },
};

const PIS: ClubVoteListClub = {
  id: "pis",
  name: "Prawo i Sprawiedliwość",
  votes: { yes: 0, no: 181, abstain: 2, absent: 7 },
};

const renderList = (clubs: ClubVoteListClub[]) =>
  render(
    <I18nProvider i18n={i18n}>
      <ClubVoteList clubs={clubs} />
    </I18nProvider>,
  );

const getRows = () =>
  Array.from(screen.getAllByRole("list")[0].children) as HTMLElement[];

const getLegendTexts = (row: HTMLElement) =>
  within(row)
    .getAllByRole("listitem")
    .map((item) => item.textContent?.replace(/\s+/g, " ").trim());

describe("<ClubVoteList />", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders one list item per club in the given order", () => {
    renderList([PIS, KO]);

    const rows = getRows();

    expect(rows).toHaveLength(2);
    expect(rows[0]).toHaveTextContent("Prawo i Sprawiedliwość");
    expect(rows[1]).toHaveTextContent("Koalicja Obywatelska");
  });

  it("renders the club name and logo", () => {
    const { container } = renderList([KO]);

    expect(screen.getByText("Koalicja Obywatelska")).toBeInTheDocument();
    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "/logos/ko.png",
    );
  });

  it("renders the four counts with their labels", () => {
    renderList([PIS]);

    expect(getLegendTexts(getRows()[0])).toEqual([
      "0 za",
      "181 przeciw",
      "2 wstrzymało się",
      "7 nie głosowało",
    ]);
  });

  it("labels each bar with the club name", () => {
    renderList([KO, PIS]);

    expect(
      screen.getByRole("img", {
        name: "Koalicja Obywatelska. Za: 151, Przeciw: 0, Wstrzymało się: 0, Nie głosowało: 6",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /^Prawo i Sprawiedliwość\. Za: 0/ }),
    ).toBeInTheDocument();
  });

  describe("given a long club name", () => {
    it("keeps the full name and truncates it to one line", () => {
      const name =
        "Polskie Stronnictwo Ludowe – Trzecia Droga – Koalicja Polska";
      renderList([{ ...PIS, name }]);

      expect(screen.getByText(name)).toHaveClass("truncate");
    });
  });

  describe("given a count of one", () => {
    it("uses the singular label", () => {
      renderList([{ ...PIS, votes: { yes: 0, no: 0, abstain: 1, absent: 1 } }]);

      expect(getLegendTexts(getRows()[0])).toEqual([
        "0 za",
        "0 przeciw",
        "1 wstrzymał się",
        "1 nie głosował",
      ]);
    });
  });

  describe("given invalid counts", () => {
    it("treats them as 0", () => {
      renderList([
        {
          ...PIS,
          votes: { yes: Number.NaN, no: -3, abstain: 2, absent: 7 },
        },
      ]);

      expect(getLegendTexts(getRows()[0]).slice(0, 2)).toEqual([
        "0 za",
        "0 przeciw",
      ]);
    });
  });

  describe("given a club with all counts 0", () => {
    it("still renders the row with zeros", () => {
      renderList([{ ...KO, votes: { yes: 0, no: 0, abstain: 0, absent: 0 } }]);

      expect(getRows()).toHaveLength(1);
      expect(
        screen.getByRole("img", {
          name: "Koalicja Obywatelska. Za: 0, Przeciw: 0, Wstrzymało się: 0, Nie głosowało: 0",
        }),
      ).toBeInTheDocument();
      expect(getLegendTexts(getRows()[0])).toEqual([
        "0 za",
        "0 przeciw",
        "0 wstrzymało się",
        "0 nie głosowało",
      ]);
    });
  });

  describe("given no clubs", () => {
    it("renders nothing", () => {
      const { container } = renderList([]);

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given a club with a blank name", () => {
    it("skips the row", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

      renderList([KO, { ...PIS, name: "   " }]);

      expect(getRows()).toHaveLength(1);
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("blank name"));
    });

    describe("and no other clubs", () => {
      it("renders nothing", () => {
        vi.spyOn(console, "warn").mockImplementation(() => {});

        const { container } = renderList([{ ...PIS, name: "" }]);

        expect(container).toBeEmptyDOMElement();
      });
    });
  });
});
