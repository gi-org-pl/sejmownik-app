import type { Meta, StoryObj } from "@storybook/react-vite";
import { SeatGridVotes } from "./SeatGridVotes";
import type { SeatGridVotesClub } from "./SeatGridVotes.types";

const CLUBS: SeatGridVotesClub[] = [
  {
    id: "pis",
    name: "Prawo i Sprawiedliwość",
    shortName: "PiS",
    votes: { yes: 0, no: 180, abstain: 2, absent: 7 },
  },
  {
    id: "ko",
    name: "Koalicja Obywatelska",
    shortName: "KO",
    votes: { yes: 150, no: 0, abstain: 0, absent: 7 },
  },
  {
    id: "psl",
    name: "PSL",
    shortName: "PSL",
    votes: { yes: 28, no: 0, abstain: 0, absent: 4 },
  },
  {
    id: "polska-2050",
    name: "Polska 2050",
    shortName: "2050",
    votes: { yes: 29, no: 0, abstain: 0, absent: 2 },
  },
  {
    id: "lewica",
    name: "Lewica",
    shortName: "Lew",
    votes: { yes: 25, no: 0, abstain: 0, absent: 1 },
  },
  {
    id: "konfederacja",
    name: "Konfederacja",
    shortName: "Konf",
    votes: { yes: 0, no: 14, abstain: 0, absent: 2 },
  },
  {
    id: "razem",
    name: "Razem",
    shortName: "Raz",
    votes: { yes: 0, no: 0, abstain: 2, absent: 2 },
  },
  {
    id: "niezrzeszeni",
    name: "Niezrzeszeni",
    shortName: "",
    votes: { yes: 0, no: 3, abstain: 0, absent: 2 },
  },
];

const meta = {
  title: "Shared/SeatGridVotes",
  component: SeatGridVotes,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          'One voting as seats: a row per club with its logo and one square per MP, ordered Za, Przeciw, Wstrzymał się, Nie głosował, and a legend. Each row is an image whose name gives the counts. Clubs with no MPs are skipped; with no clubs it shows "brak danych". Use the viewport toolbar for the mobile layout (logo above the seats).',
      },
    },
  },
  args: { clubs: CLUBS },
  decorators: [
    (Story) => (
      <div className="w-200 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SeatGridVotes>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoData: Story = {
  args: { clubs: [] },
};
