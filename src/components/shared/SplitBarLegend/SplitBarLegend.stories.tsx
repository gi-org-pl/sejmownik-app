import type { Meta, StoryObj } from "@storybook/react-vite";
import { SplitBarLegend } from "./SplitBarLegend";
import type { SplitBarLegendItem } from "./SplitBarLegend.types";

const votes: SplitBarLegendItem[] = [
  { id: "for", count: "231", label: "za", tone: "positive" },
  { id: "against", count: "204", label: "przeciw", tone: "negative" },
  { id: "abstain", count: "3", label: "wstrzymało się", tone: "caution" },
  { id: "absent", count: "22", label: "nie głosowało", tone: "neutral" },
];

const bills: SplitBarLegendItem[] = [
  { id: "enacted", count: "368", label: "weszły w życie", tone: "enacted" },
  {
    id: "pending",
    count: "23",
    label: "czekają na Senat lub Prezydenta",
    tone: "pending",
  },
  { id: "vetoed", count: "21", label: "zawetowane", tone: "vetoed" },
  {
    id: "inProgress",
    count: "610",
    label: "w pracach Sejmu",
    tone: "inProgress",
  },
  {
    id: "rejected",
    count: "182",
    label: "odrzucone lub wycofane",
    tone: "neutral",
  },
];

const answers: SplitBarLegendItem[] = [
  { id: "full", count: "14", label: "udzielona", tone: "positive" },
  { id: "partial", count: "3", label: "częściowa", tone: "caution" },
  { id: "refused", count: "1", label: "odmowna", tone: "negative" },
  { id: "none", count: "4", label: "brak odpowiedzi", tone: "neutral" },
];

const meta = {
  title: "Shared/Data Visualization/SplitBarLegend",
  component: SplitBarLegend,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Counts and labels listed under a SplitBar, either separated with slashes or preceded by a square in the segment's tone. Items wrap whole to the next line.",
      },
    },
  },
  args: {
    items: votes,
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["slash", "markers"] },
  },
} satisfies Meta<typeof SplitBarLegend>;

export default meta;

type Story = StoryObj<typeof meta>;

export const VotesSlash: Story = {
  args: { variant: "slash" },
};

export const VotesMarkers: Story = {};

export const BillsSlash: Story = {
  args: { items: bills, variant: "slash" },
};

export const BillsMarkers: Story = {
  args: { items: bills },
};

export const AnswersSlash: Story = {
  args: { items: answers, variant: "slash" },
};

export const AnswersMarkers: Story = {
  args: { items: answers },
};

export const Wrapping: Story = {
  args: { items: bills },
  decorators: [
    (Story) => (
      <div className="w-60 max-w-full">
        <Story />
      </div>
    ),
  ],
};
