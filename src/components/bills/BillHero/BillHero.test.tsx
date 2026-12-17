import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { BillHero } from "./BillHero";
import { BILL_HERO_TEST_IDS as IDS } from "./BillHero.constants";
import type { BillHeroProps } from "./BillHero.types";

const BILL: BillHeroProps = {
  plainTitle: "Artyści zawodowi dostaną dopłatę do składek ZUS",
  title:
    "Rządowy projekt ustawy o zabezpieczeniu socjalnym osób wykonujących zawód artystyczny",
  submitter: "Rada Ministrów",
};

const renderHero = (props: Partial<BillHeroProps> = {}) =>
  render(
    <I18nProvider i18n={i18n}>
      <BillHero {...BILL} {...props} />
    </I18nProvider>,
  );

describe("<BillHero />", () => {
  describe("given a bill with all data", () => {
    it("renders the plain title as h1 and the official title", () => {
      renderHero();

      expect(
        screen.getByRole("heading", { level: 1, name: BILL.plainTitle }),
      ).toBeInTheDocument();
      expect(screen.getByText(BILL.title).tagName).toBe("P");
    });

    it("renders the submitter", () => {
      renderHero();

      expect(screen.getByTestId(IDS.meta)).toHaveTextContent(
        "Wnioskodawca: Rada Ministrów",
      );
    });
  });

  describe("given no submitter", () => {
    it("renders no metadata block", () => {
      renderHero({ submitter: null });

      expect(screen.queryByTestId(IDS.meta)).not.toBeInTheDocument();
      expect(screen.queryByText(/Wnioskodawca/)).not.toBeInTheDocument();
    });
  });

  describe("given a blank submitter", () => {
    it("renders no metadata block", () => {
      renderHero({ submitter: " " });

      expect(screen.queryByTestId(IDS.meta)).not.toBeInTheDocument();
    });
  });

  describe("given long titles", () => {
    it("renders them whole and lets them wrap", () => {
      const plainTitle = "Bardzo długi tytuł ".repeat(8).trim();
      const title = "Bardzo długi tytuł urzędowy ".repeat(12).trim();

      renderHero({ plainTitle, title });

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        plainTitle,
      );
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });
});
