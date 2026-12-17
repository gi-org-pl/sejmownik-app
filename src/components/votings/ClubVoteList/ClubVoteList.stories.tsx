import type { Meta, StoryObj } from "@storybook/react-vite";
import { ClubVoteList } from "./ClubVoteList";
import type { ClubVoteListClub } from "./ClubVoteList.types";

const CLUBS: ClubVoteListClub[] = [
  {
    id: "ko",
    name: "Koalicja Obywatelska",
    votes: { yes: 151, no: 0, abstain: 0, absent: 6 },
  },
  {
    id: "pis",
    name: "Prawo i Sprawiedliwość",
    votes: { yes: 0, no: 181, abstain: 2, absent: 7 },
  },
  {
    id: "psl",
    name: "PSL – Trzecia Droga",
    votes: { yes: 30, no: 0, abstain: 0, absent: 2 },
  },
  {
    id: "polska-2050",
    name: "Polska 2050",
    votes: { yes: 29, no: 0, abstain: 0, absent: 2 },
  },
  {
    id: "lewica",
    name: "Lewica",
    votes: { yes: 22, no: 0, abstain: 0, absent: 4 },
  },
  {
    id: "konfederacja",
    name: "Konfederacja",
    votes: { yes: 0, no: 16, abstain: 0, absent: 2 },
  },
];

const meta = {
  title: "Votings/ClubVoteList",
  component: ClubVoteList,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "How each club voted in one voting: a row per club with its logo and name, a bar split into Za, Przeciw and Wstrzymało się, and the four counts under it. Clubs keep the order given by the parent. Clubs with a blank name are skipped; with no clubs nothing is rendered. Below `md` the name sits above the bar.",
      },
    },
  },
  args: { clubs: CLUBS },
  argTypes: {
    clubs: {
      description:
        "Clubs in display order: `id`, `name`, optional `logoSrc` and `votes` (`yes`, `no`, `abstain`, `absent`). Invalid counts are treated as 0.",
      control: "object",
    },
  },
} satisfies Meta<typeof ClubVoteList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SingleClub: Story = {
  name: "Single club",
  args: { clubs: [CLUBS[0]] },
};

export const LongClubName: Story = {
  name: "Long club name",
  args: {
    clubs: [
      {
        id: "long",
        name: "Polskie Stronnictwo Ludowe – Trzecia Droga – Koalicja Polska – Centrum dla Polski",
        votes: { yes: 30, no: 1, abstain: 1, absent: 2 },
      },
      CLUBS[1],
    ],
  },
};

export const AllZero: Story = {
  name: "All counts 0",
  args: {
    clubs: [
      {
        id: "niezrzeszeni",
        name: "Niezrzeszeni",
        votes: { yes: 0, no: 0, abstain: 0, absent: 0 },
      },
    ],
  },
};
