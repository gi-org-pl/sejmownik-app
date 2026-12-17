import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { PARTY_LOGO_TEST_ID } from "@/components/shared/PartyLogo/PartyLogo.constants";
import { MpProfileHeader } from "./MpProfileHeader";
import { MP_PROFILE_HEADER_TEST_IDS as IDS } from "./MpProfileHeader.constants";
import type {
  MpProfileHeaderProps,
  MpProfileHeaderReadyProps,
} from "./MpProfileHeader.types";

const CLUB = "Koalicja Obywatelska";
const CLUB_HREF = "/kluby/koalicja-obywatelska";

const CURRENT_MP: MpProfileHeaderReadyProps = {
  firstName: "Anna Maria",
  lastName: "Żukowska",
  clubName: CLUB,
  clubHref: CLUB_HREF,
  currentTermNumber: 10,
  terms: [8, 9, 10],
};

const renderHeader = (props: MpProfileHeaderProps) =>
  render(
    <I18nProvider i18n={i18n}>
      <MemoryRouter>
        <MpProfileHeader {...props} />
      </MemoryRouter>
    </I18nProvider>,
  );

describe("<MpProfileHeader />", () => {
  describe("given a current MP with a club and three terms", () => {
    it("renders initials, name as h1, PartyLogo with club name and terms", () => {
      renderHeader(CURRENT_MP);

      expect(screen.getByTestId(IDS.avatar)).toHaveTextContent("AŻ");
      expect(
        screen.getByRole("heading", { level: 1, name: "Anna Maria Żukowska" }),
      ).toBeInTheDocument();
      expect(screen.getByTestId(IDS.club)).toHaveTextContent(CLUB);
      expect(
        within(screen.getByTestId(IDS.club)).getByTestId(PARTY_LOGO_TEST_ID),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("listitem")).toHaveLength(3);
    });

    it("hides the initials circle from assistive technology", () => {
      renderHeader(CURRENT_MP);

      expect(screen.getByTestId(IDS.avatar)).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("shows the club line from md and the corner logo below md", () => {
      renderHeader(CURRENT_MP);

      expect(screen.getByTestId(IDS.club)).toHaveClass("hidden", "md:flex");
      expect(screen.getByTestId(IDS.cornerLogo)).toHaveClass("md:hidden");
      expect(
        within(screen.getByTestId(IDS.cornerLogo)).getByRole("img", {
          name: CLUB,
        }),
      ).toBeInTheDocument();
    });
  });

  describe("given clubHref", () => {
    it("links the club by its name", () => {
      renderHeader(CURRENT_MP);

      const links = screen.getAllByRole("link", { name: CLUB });

      expect(links).toHaveLength(2);
      for (const link of links) {
        expect(link).toHaveAttribute("href", CLUB_HREF);
      }
    });
  });

  describe("given no clubHref", () => {
    it("renders the club without a link", () => {
      renderHeader({ ...CURRENT_MP, clubHref: null });

      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(screen.getByTestId(IDS.club)).toHaveTextContent(CLUB);
    });
  });

  describe("given no club", () => {
    it('renders "Brak danych o klubie" on every width and no logo', () => {
      renderHeader({ ...CURRENT_MP, clubName: null });

      expect(screen.getByTestId(IDS.club)).toHaveTextContent(
        "Brak danych o klubie",
      );
      expect(screen.getByTestId(IDS.club)).not.toHaveClass("hidden");
      expect(screen.queryByTestId(PARTY_LOGO_TEST_ID)).not.toBeInTheDocument();
      expect(screen.queryByTestId(IDS.cornerLogo)).not.toBeInTheDocument();
    });
  });

  describe("given a blank club name", () => {
    it('renders "Brak danych o klubie" instead of an empty club', () => {
      renderHeader({ ...CURRENT_MP, clubName: "  " });

      expect(screen.getByTestId(IDS.club)).toHaveTextContent(
        "Brak danych o klubie",
      );
      expect(screen.queryByTestId(IDS.cornerLogo)).not.toBeInTheDocument();
    });
  });

  describe("given showAvatar false", () => {
    it("renders no circle and shows the club line on every width", () => {
      renderHeader({ ...CURRENT_MP, showAvatar: false });

      expect(screen.queryByTestId(IDS.avatar)).not.toBeInTheDocument();
      expect(screen.queryByTestId(IDS.cornerLogo)).not.toBeInTheDocument();
      expect(screen.getByTestId(IDS.club)).not.toHaveClass("hidden");
    });
  });

  describe("given no terms", () => {
    it("renders the terms no-data state", () => {
      renderHeader({ ...CURRENT_MP, terms: [] });

      expect(screen.getByText("Brak danych")).toBeInTheDocument();
      expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    });
  });

  describe("given a very long name", () => {
    it("renders the whole name in the heading", () => {
      const lastName = "Wielkopolska-Świętokrzyska-Zachodniopomorska";

      renderHeader({ ...CURRENT_MP, lastName });

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        `Anna Maria ${lastName}`,
      );
      expect(screen.getByRole("heading", { level: 1 })).toHaveClass(
        "wrap-break-word",
      );
    });
  });

  describe("given loading", () => {
    it("renders the skeleton with aria-busy and no data", () => {
      renderHeader({ loading: true });

      expect(screen.getByTestId(IDS.skeleton)).toHaveAttribute(
        "aria-busy",
        "true",
      );
      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });
});
