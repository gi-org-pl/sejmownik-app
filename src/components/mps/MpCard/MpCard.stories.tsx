import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { MpCard } from "./MpCard";
import type { MpCardProps } from "./MpCard.types";

const baseArgs: MpCardProps = {
  id: 1,
  firstName: "Andrzej",
  lastName: "Domański",
  clubName: "Koalicja Obywatelska",
  photoUrl: null,
  participationPercent: 76,
  interpellations: { count: 57, median: 30.5, q1: 12, q3: 62, scaleMax: 120 },
};

const meta: Meta<typeof MpCard> = {
  title: "Mps/MpCard",
  component: MpCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Card of one MP in the list: photo, name, club, participation in votes and a comparison of the MP's interpellations with the median and the typical range. The card links to the MP's profile. Presentational: percent and quartiles are computed by the parent.

\`clubName\`, \`photoUrl\`, \`participationPercent\` and \`interpellations.count\` can be \`null\` when the data is missing.

`,
      },
    },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div className="w-72">
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
  args: baseArgs,
};

export default meta;
type Story = StoryObj<typeof MpCard>;

export const Default: Story = {};

export const LongName: Story = {
  args: { firstName: "Władysław", lastName: "Bartoszewski" },
};

export const NoClub: Story = { args: { clubName: null } };

export const NoPhoto: Story = { args: { photoUrl: null } };

export const NoMetricData: Story = {
  args: {
    participationPercent: null,
    interpellations: { ...baseArgs.interpellations, count: null },
  },
};
