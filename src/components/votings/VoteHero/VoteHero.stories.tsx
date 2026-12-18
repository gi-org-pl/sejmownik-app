import type { Meta, StoryObj } from "@storybook/react-vite";
import { VoteHero } from "./VoteHero";

const meta = {
  title: "Votings/VoteHero",
  component: VoteHero,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Header of a voting details page: the result as the page h1 with a decorative VoteIcon, the voting title and static tags with the sitting, voting number and date (Europe/Warsaw). Invalid metadata drops its tag.",
      },
    },
  },
  argTypes: {
    result: { control: "inline-radio", options: ["passed", "rejected"] },
  },
  args: {
    result: "passed",
    title:
      "Głosowanie nad całością projektu ustawy o zabezpieczeniu socjalnym osób wykonujących zawód artystyczny",
    sittingNumber: 23,
    votingNumber: 106,
    date: "2026-10-08T09:42:00Z",
  },
} satisfies Meta<typeof VoteHero>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Passed: Story = {};

export const Rejected: Story = {
  args: { result: "rejected" },
};

export const LongTitle: Story = {
  args: {
    title:
      "Głosowanie nad całością projektu ustawy o zmianie ustawy o opiece nad dziećmi w wieku do lat 3 oraz niektórych innych ustaw w związku z wprowadzeniem programu Aktywny Maluch na lata 2026–2030 wraz z poprawkami Senatu",
  },
};

export const MissingMetadata: Story = {
  args: { title: "", votingNumber: 0, date: "nie-data" },
};
