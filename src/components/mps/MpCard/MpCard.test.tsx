import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { PARTY_LOGO_TEST_ID } from "@/components/shared/PartyLogo/PartyLogo.constants";
import { MpCard } from "./MpCard";
import type { MpCardData, MpCardProps } from "./MpCard.types";

const baseProps: MpCardData = {
  id: 7,
  firstName: "Władysław",
  lastName: "Bartoszewski",
  clubName: "PSL – Trzecia Droga",
  participationPercent: 98,
  interpellationsCount: 117,
};

const renderCard = (props: MpCardProps = baseProps) => {
  const router = createMemoryRouter(
    [
      { path: "/", element: <MpCard {...props} /> },
      { path: "/poslowie/:id", element: <p>Profil posła</p> },
    ],
    { initialEntries: ["/"] },
  );

  return render(
    <I18nProvider i18n={i18n}>
      <RouterProvider router={router} />
    </I18nProvider>,
  );
};

describe("<MpCard />", () => {
  describe("given variant full", () => {
    it("renders initials, logo, name, attendance and interpellations", () => {
      renderCard();

      expect(screen.getByText("WB")).toBeInTheDocument();
      expect(screen.getByTestId(PARTY_LOGO_TEST_ID)).toBeInTheDocument();
      expect(screen.getByText("Władysław Bartoszewski")).toBeInTheDocument();
      expect(screen.getByText("98%")).toBeInTheDocument();
      expect(screen.getByText("frekwencja")).toBeInTheDocument();
      expect(screen.getByText("117")).toBeInTheDocument();
      expect(screen.getByText("interpelacji")).toBeInTheDocument();
      expect(screen.getByRole("link")).toHaveAccessibleName(
        "Władysław Bartoszewski, PSL – Trzecia Droga, 98% frekwencja, 117 interpelacji",
      );
    });

    it("hides the initials circle and the logo from assistive technology", () => {
      renderCard();

      const link = screen.getByRole("link");

      expect(within(link).queryByRole("img")).not.toBeInTheDocument();
      expect(
        within(link).getAllByRole("img", { hidden: true }).length,
      ).toBeGreaterThan(0);
    });

    it("rounds the attendance to a whole percent", () => {
      renderCard({ ...baseProps, participationPercent: 97.6 });

      expect(screen.getByText("98%")).toBeInTheDocument();
    });

    it("shows the club logo image when a source is given", () => {
      const { container } = renderCard({
        ...baseProps,
        clubLogoSrc: "/logos/psl.svg",
      });

      expect(container.querySelector('img[src="/logos/psl.svg"]')).not.toBe(
        null,
      );
    });
  });

  describe("given variant simple", () => {
    it("renders no numbers", () => {
      renderCard({ ...baseProps, variant: "simple" });

      expect(screen.getByText("Władysław Bartoszewski")).toBeInTheDocument();
      expect(screen.queryByText("98%")).not.toBeInTheDocument();
      expect(screen.queryByText("frekwencja")).not.toBeInTheDocument();
      expect(screen.queryByText("117")).not.toBeInTheDocument();
      expect(screen.getByRole("link")).toHaveAccessibleName(
        "Władysław Bartoszewski, PSL – Trzecia Droga",
      );
    });
  });

  describe("given showAvatar false", () => {
    it("renders no circle", () => {
      renderCard({ ...baseProps, showAvatar: false });

      expect(screen.queryByText("WB")).not.toBeInTheDocument();
      expect(screen.queryByTestId(PARTY_LOGO_TEST_ID)).not.toBeInTheDocument();
      expect(screen.getByRole("link")).toHaveAccessibleName(
        "Władysław Bartoszewski, PSL – Trzecia Droga, 98% frekwencja, 117 interpelacji",
      );
    });
  });

  describe("given a long name", () => {
    it("clamps to two lines and keeps the full accessible name", () => {
      renderCard({
        ...baseProps,
        firstName: "Małgorzata Aleksandra",
        lastName: "Kowalczyk-Wiśniewska-Zawadzka",
      });

      const fullName = "Małgorzata Aleksandra Kowalczyk-Wiśniewska-Zawadzka";

      expect(screen.getByText(fullName)).toHaveClass("line-clamp-2");
      expect(screen.getByRole("link")).toHaveAccessibleName(
        `${fullName}, PSL – Trzecia Droga, 98% frekwencja, 117 interpelacji`,
      );
    });
  });

  describe("given a hyphenated last name", () => {
    it("takes the initial from its first part", () => {
      renderCard({ ...baseProps, lastName: "Kosiniak-Kamysz" });

      expect(screen.getByText("WK")).toBeInTheDocument();
    });
  });

  describe("given null numbers", () => {
    it('renders "brak danych"', () => {
      renderCard({
        ...baseProps,
        participationPercent: null,
        interpellationsCount: null,
      });

      expect(screen.getAllByText("brak danych")).toHaveLength(2);
      expect(screen.getByText("frekwencja")).toBeInTheDocument();
      expect(screen.getByText("interpelacje")).toBeInTheDocument();
      expect(screen.queryByText("0")).not.toBeInTheDocument();
      expect(screen.queryByText("0%")).not.toBeInTheDocument();
      expect(screen.getByRole("link")).toHaveAccessibleName(
        "Władysław Bartoszewski, PSL – Trzecia Droga, frekwencja: brak danych, interpelacje: brak danych",
      );
    });
  });

  describe("given zero values", () => {
    it("renders the zeros, not a missing state", () => {
      renderCard({
        ...baseProps,
        participationPercent: 0,
        interpellationsCount: 0,
      });

      expect(screen.getByText("0%")).toBeInTheDocument();
      expect(screen.getByText("0")).toBeInTheDocument();
      expect(screen.queryByText("brak danych")).not.toBeInTheDocument();
    });
  });

  describe.each([
    [1, "interpelacja"],
    [3, "interpelacje"],
    [5, "interpelacji"],
    [22, "interpelacje"],
  ])("given %i interpellations", (count, label) => {
    it(`labels them "${label}"`, () => {
      renderCard({ ...baseProps, interpellationsCount: count });

      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  describe("given no club", () => {
    it("renders no logo", () => {
      renderCard({ ...baseProps, clubName: null });

      expect(screen.queryByTestId(PARTY_LOGO_TEST_ID)).not.toBeInTheDocument();
      expect(screen.getByText("WB")).toBeInTheDocument();
      expect(screen.getByRole("link")).toHaveAccessibleName(
        "Władysław Bartoszewski, 98% frekwencja, 117 interpelacji",
      );
    });

    it("gives only the name in variant simple", () => {
      renderCard({ ...baseProps, clubName: null, variant: "simple" });

      expect(screen.queryByTestId(PARTY_LOGO_TEST_ID)).not.toBeInTheDocument();
      expect(screen.getByRole("link")).toHaveAccessibleName(
        "Władysław Bartoszewski",
      );
    });
  });

  describe("given loading", () => {
    it("renders the skeleton", () => {
      const { container } = renderCard({ loading: true });

      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(container.querySelector("[aria-busy='true']")).not.toBe(null);
      expect(screen.getByTestId("mp-card-skeleton-facts")).toBeInTheDocument();
    });

    it("renders no facts row for variant simple", () => {
      renderCard({ loading: true, variant: "simple" });

      expect(
        screen.queryByTestId("mp-card-skeleton-facts"),
      ).not.toBeInTheDocument();
    });
  });

  it("links to the MP profile", () => {
    renderCard();

    const link = screen.getByRole("link");

    expect(link).toHaveAttribute("href", "/poslowie/7");

    fireEvent.click(link);

    expect(screen.getByText("Profil posła")).toBeInTheDocument();
  });
});
