import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, type MockInstance, vi } from "vitest";
import { VOTE_ICON_TEST_ID } from "@/components/shared/VoteIcon/VoteIcon.constants";
import { VoteHero } from "./VoteHero";
import { VOTE_HERO_TEST_IDS as IDS } from "./VoteHero.constants";
import type { VoteHeroProps } from "./VoteHero.types";

const VOTING: VoteHeroProps = {
  result: "passed",
  title:
    "Głosowanie nad całością projektu ustawy o zabezpieczeniu socjalnym osób wykonujących zawód artystyczny",
  sittingNumber: 23,
  votingNumber: 106,
  date: "2026-10-08T09:42:00Z",
};

const renderHero = (props: Partial<VoteHeroProps> = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <VoteHero {...VOTING} {...props} />
    </I18nProvider>,
  );

const getTags = () =>
  within(screen.getByTestId(IDS.meta))
    .getAllByRole("listitem")
    .map((item) => item.textContent);

describe("<VoteHero />", () => {
  let warn: MockInstance<typeof console.warn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given result passed", () => {
    it('renders "Sejm przyjął ustawę" as h1 with the yes icon', () => {
      renderHero();

      expect(
        screen.getByRole("heading", { level: 1, name: "Sejm przyjął ustawę" }),
      ).toBeInTheDocument();
      const icon = screen.getByTestId(VOTE_ICON_TEST_ID);
      expect(icon).toHaveAttribute("aria-hidden", "true");
      expect(within(icon).getByTestId("vote-icon-check")).toBeInTheDocument();
    });
  });

  describe("given result rejected", () => {
    it('renders "Sejm odrzucił ustawę" as h1 with the no icon', () => {
      renderHero({ result: "rejected" });

      expect(
        screen.getByRole("heading", { level: 1, name: "Sejm odrzucił ustawę" }),
      ).toBeInTheDocument();
      const icon = screen.getByTestId(VOTE_ICON_TEST_ID);
      expect(icon).toHaveAttribute("aria-hidden", "true");
      expect(within(icon).getByTestId("vote-icon-cross")).toBeInTheDocument();
    });
  });

  describe("given valid props", () => {
    it("renders the title as a paragraph", () => {
      renderHero();

      expect(screen.getByText(VOTING.title).tagName).toBe("P");
    });

    it("renders sitting, voting number and formatted date as static tags", () => {
      renderHero();

      expect(getTags()).toEqual([
        "23. posiedzenie Sejmu",
        "Głosowanie nr 106",
        "8 października 2026, 11:42",
      ]);
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("given dates around time zone changes", () => {
    it.each([
      ["2026-12-01T10:05:00Z", "1 grudnia 2026, 11:05"],
      ["2026-10-08T22:30:00Z", "9 października 2026, 00:30"],
      ["2026-10-08T11:42:31", "8 października 2026, 11:42"],
    ])("renders %s as %s in Warsaw time", (date, expected) => {
      renderHero({ date });

      expect(getTags()).toContain(expected);
    });
  });

  describe("given an invalid date", () => {
    it.each([
      "",
      "nie-data",
      "2026-10-08",
      "2026-02-31T10:00:00Z",
    ])("omits the date tag for %j", (date) => {
      renderHero({ date });

      expect(getTags()).toEqual(["23. posiedzenie Sejmu", "Głosowanie nr 106"]);
      expect(warn).toHaveBeenCalledWith(
        "VoteHero: invalid date, the tag is omitted.",
      );
    });
  });

  describe("given an invalid sitting or voting number", () => {
    it.each([
      0,
      -1,
      1.5,
      Number.NaN,
    ])("omits the sitting tag for %s", (sittingNumber) => {
      renderHero({ sittingNumber });

      expect(getTags()).toEqual([
        "Głosowanie nr 106",
        "8 października 2026, 11:42",
      ]);
      expect(warn).toHaveBeenCalledWith(
        "VoteHero: invalid sittingNumber, the tag is omitted.",
      );
    });

    it.each([
      0,
      -3,
      2.5,
      Number.POSITIVE_INFINITY,
    ])("omits the voting number tag for %s", (votingNumber) => {
      renderHero({ votingNumber });

      expect(getTags()).toEqual([
        "23. posiedzenie Sejmu",
        "8 października 2026, 11:42",
      ]);
      expect(warn).toHaveBeenCalledWith(
        "VoteHero: invalid votingNumber, the tag is omitted.",
      );
    });
  });

  describe("given no valid metadata", () => {
    it("renders no tag list", () => {
      renderHero({ sittingNumber: 0, votingNumber: 0, date: "" });

      expect(screen.queryByTestId(IDS.meta)).not.toBeInTheDocument();
      expect(warn).toHaveBeenCalledTimes(3);
    });
  });

  describe("given a blank title", () => {
    it("omits the paragraph", () => {
      renderHero({ title: "  " });

      expect(screen.queryByText(VOTING.title)).not.toBeInTheDocument();
      expect(screen.getByRole("banner").querySelectorAll("p")).toHaveLength(0);
      expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    });
  });

  describe("given a long title", () => {
    it("renders it whole", () => {
      const title = "Bardzo długa nazwa głosowania ".repeat(12).trim();

      renderHero({ title });

      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });
});
