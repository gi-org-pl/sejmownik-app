import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen, within } from "@testing-library/react";
import { SeatGridVotes } from "./SeatGridVotes";
import { SEAT_GRID_VOTES_TEST_IDS as IDS } from "./SeatGridVotes.constants";
import type {
  SeatGridVotesClub,
  SeatGridVotesProps,
} from "./SeatGridVotes.types";

const LEWICA: SeatGridVotesClub = {
  id: "lewica",
  name: "Lewica",
  shortName: "Lew",
  votes: { yes: 2, no: 1, abstain: 1, absent: 1 },
};

const RAZEM: SeatGridVotesClub = {
  id: "razem",
  name: "Razem",
  shortName: "Raz",
  votes: { yes: 0, no: 0, abstain: 2, absent: 2 },
};

const renderGrid = (props: Partial<SeatGridVotesProps> = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <SeatGridVotes clubs={[LEWICA, RAZEM]} {...props} />
    </I18nProvider>,
  );

const getClubRows = () =>
  within(screen.getByTestId(IDS.clubs)).getAllByRole("listitem");

describe("<SeatGridVotes />", () => {
  it("renders the default title as a heading", () => {
    renderGrid();

    expect(
      screen.getByRole("heading", { level: 2, name: "Rozkład głosów na sali" }),
    ).toBeInTheDocument();
  });

  describe("given a title", () => {
    it("renders that title", () => {
      renderGrid({ title: "Wynik głosowania" });

      expect(
        screen.getByRole("heading", { level: 2, name: "Wynik głosowania" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a club with a logo", () => {
    it("renders the logo image", () => {
      const { container } = renderGrid({
        clubs: [{ ...LEWICA, logoSrc: "/logos/lewica.png" }],
      });

      expect(container.querySelector("img")).toHaveAttribute(
        "src",
        "/logos/lewica.png",
      );
    });
  });

  describe("given a club without a logo", () => {
    it("renders the PartyLogo letter fallback", () => {
      const { container } = renderGrid({ clubs: [LEWICA] });

      expect(container.querySelector("img")).toBeNull();
      expect(within(getClubRows()[0]).getByText("L")).toBeInTheDocument();
    });
  });

  describe("given a club with a blank name", () => {
    it("skips the row", () => {
      renderGrid({ clubs: [LEWICA, { ...RAZEM, name: "  " }] });

      expect(getClubRows()).toHaveLength(1);
    });
  });

  describe("given clubs", () => {
    it("renders one row per club with PartyLogo and name", () => {
      renderGrid();

      const rows = getClubRows();
      expect(rows).toHaveLength(2);
      expect(rows[0]).toHaveTextContent("Lewica");
      expect(rows[1]).toHaveTextContent("Razem");
      expect(within(rows[0]).getByTestId("party-logo")).toBeInTheDocument();
    });

    it("renders as many dots as MPs, ordered yes, no, abstain, absent", () => {
      renderGrid({ clubs: [LEWICA] });

      const seats = screen.getAllByTestId(IDS.seat);
      expect(seats.map((seat) => seat.dataset.vote)).toEqual([
        "yes",
        "yes",
        "no",
        "abstain",
        "absent",
      ]);
      expect(seats[0]).toHaveClass("bg-gi-green");
      expect(seats[2]).toHaveClass("bg-gi-red");
      expect(seats[3]).toHaveClass("bg-gi-navy");
      expect(seats[4]).toHaveClass("bg-white", "border-gi-dark-ash");
    });

    it("exposes the counts of each club as text", () => {
      renderGrid();

      expect(
        screen.getByRole("img", {
          name: "Lewica: 2 za, 1 przeciw, 1 wstrzymał się, 1 nie głosował",
        }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("img", {
          name: "Razem: 0 za, 0 przeciw, 2 wstrzymał się, 2 nie głosował",
        }),
      ).toBeInTheDocument();
    });
  });

  describe("given clubs, for assistive technology", () => {
    it("exposes one image per club and hides the legend markers", () => {
      renderGrid();

      expect(screen.getAllByRole("img", { name: /za,/ })).toHaveLength(2);
      const legendItem = screen.getByText("Przeciw").closest("li");
      expect(legendItem?.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("given invalid counts", () => {
    it("draws them as zero", () => {
      renderGrid({
        clubs: [
          {
            ...LEWICA,
            votes: { yes: -3, no: 1.5, abstain: Number.NaN, absent: 1 },
          },
        ],
      });

      expect(screen.getAllByTestId(IDS.seat)).toHaveLength(1);
      expect(
        screen.getByRole("img", {
          name: "Lewica: 0 za, 0 przeciw, 0 wstrzymał się, 1 nie głosował",
        }),
      ).toBeInTheDocument();
    });
  });

  describe("given a club with zero MPs", () => {
    it("skips the row", () => {
      renderGrid({
        clubs: [
          LEWICA,
          { ...RAZEM, votes: { yes: 0, no: 0, abstain: 0, absent: 0 } },
        ],
      });

      expect(getClubRows()).toHaveLength(1);
      expect(screen.queryByText("Razem")).not.toBeInTheDocument();
    });
  });

  describe.each([
    ["no clubs", []],
    [
      "only empty clubs",
      [{ ...RAZEM, votes: { yes: 0, no: 0, abstain: 0, absent: 0 } }],
    ],
  ])("given %s", (_, clubs) => {
    it('renders "brak danych" and no legend', () => {
      renderGrid({ clubs });

      expect(screen.getByText("brak danych")).toBeInTheDocument();
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
      expect(screen.getByRole("heading")).toBeInTheDocument();
    });
  });

  it("renders the four-item legend", () => {
    renderGrid();

    const legend = within(screen.getByTestId(IDS.legend)).getAllByRole(
      "listitem",
    );
    expect(legend.map((item) => item.textContent)).toEqual([
      "Za",
      "Przeciw",
      "Wstrzymał się",
      "Nie głosował",
    ]);
  });
});
