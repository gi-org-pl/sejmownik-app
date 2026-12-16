import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { MpCard } from "./MpCard";
import type { MpCardData, MpCardProps } from "./MpCard.types";

const baseArgs: MpCardData = {
  id: 1,
  firstName: "Andrzej",
  lastName: "Domański",
  clubName: "Koalicja Obywatelska",
  participationPercent: 98,
  interpellationsCount: 117,
};

const GRID_ITEMS: MpCardProps[] = [
  baseArgs,
  {
    ...baseArgs,
    id: 2,
    firstName: "Małgorzata Aleksandra",
    lastName: "Kowalczyk-Wiśniewska-Zawadzka",
    clubName: "Prawo i Sprawiedliwość",
  },
  {
    ...baseArgs,
    id: 3,
    firstName: "Ewa",
    lastName: "Wiśniewska",
    clubName: null,
    participationPercent: null,
    interpellationsCount: 1,
  },
  { loading: true },
];

const meta: Meta<typeof MpCard> = {
  title: "Mps/MpCard",
  component: MpCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Tile of one MP in the list (Figma: MPTile). Initials circle with the club logo in its corner, the name clamped to two lines and, in the \`full\` variant, attendance and the number of interpellations. The whole tile is one link to the MP's profile.

\`clubName\`, \`participationPercent\` and \`interpellationsCount\` can be \`null\`: no logo, or "brak danych" in place of the number. \`loading\` renders the skeleton of the variant.
`,
      },
    },
    cardWidth: "w-72",
  },
  decorators: [
    (Story, { parameters }) => (
      <MemoryRouter>
        <div className={parameters.cardWidth}>
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
  args: baseArgs,
};

export default meta;
type Story = StoryObj<typeof MpCard>;

export const Full: Story = {};

export const FullLoading: Story = { args: { loading: true } };

export const Simple: Story = { args: { variant: "simple" } };

export const SimpleLoading: Story = {
  args: { loading: true, variant: "simple" },
};

export const LongName: Story = {
  args: {
    firstName: "Małgorzata Aleksandra",
    lastName: "Kowalczyk-Wiśniewska-Zawadzka",
  },
};

export const NoData: Story = {
  args: { participationPercent: null, interpellationsCount: null },
};

export const NoClub: Story = { args: { clubName: null } };

export const NoAvatar: Story = { args: { showAvatar: false } };

export const Grid: Story = {
  parameters: { cardWidth: "w-200" },
  render: () => (
    <ul className="grid grid-cols-2 gap-4">
      {GRID_ITEMS.map((item) => (
        <li key={"id" in item ? item.id : "loading"} className="min-w-0">
          <MpCard {...item} />
        </li>
      ))}
    </ul>
  ),
};
