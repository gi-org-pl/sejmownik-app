import type { Meta, StoryObj } from "@storybook/react-vite";
import { SplitBar } from "./SplitBar";
import type { SplitBarSegment } from "./SplitBar.types";

const answers = (...values: number[]): SplitBarSegment[] => [
  { id: "full", label: "udzielona", value: values[0], tone: "positive" },
  { id: "partial", label: "częściowa", value: values[1], tone: "caution" },
  { id: "refused", label: "odmowna", value: values[2], tone: "negative" },
  { id: "none", label: "brak odpowiedzi", value: values[3], tone: "neutral" },
];

const votes = (...values: number[]): SplitBarSegment[] => [
  { id: "for", label: "za", value: values[0], tone: "positive" },
  { id: "against", label: "przeciw", value: values[1], tone: "negative" },
  { id: "abstain", label: "wstrzymało się", value: values[2], tone: "caution" },
  { id: "absent", label: "nie głosowało", value: values[3], tone: "neutral" },
];

const bills = (...values: number[]): SplitBarSegment[] => [
  { id: "enacted", label: "weszły w życie", value: values[0], tone: "enacted" },
  {
    id: "pending",
    label: "czekają na Senat lub Prezydenta",
    value: values[1],
    tone: "pending",
  },
  { id: "vetoed", label: "zawetowane", value: values[2], tone: "vetoed" },
  {
    id: "inProgress",
    label: "w pracach Sejmu",
    value: values[3],
    tone: "inProgress",
  },
  {
    id: "rejected",
    label: "odrzucone lub wycofane",
    value: values[4],
    tone: "neutral",
  },
];

const meta = {
  title: "Shared/Data Visualization/SplitBar",
  component: SplitBar,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "One bar split into coloured parts, each as wide as its share, in two heights (large 24 px, small 16 px), with a SplitBarLegend (markers or slashes) or no legend. The legend is the accessible content; the bar is hidden from assistive technology.",
      },
    },
  },
  args: {
    segments: answers(14, 3, 1, 4),
    "aria-label": "Odpowiedzi na interpelacje",
  },
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["large", "small"],
    },
    legend: {
      control: "inline-radio",
      options: ["markers", "slash", "none"],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-140 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SplitBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Answers24: Story = {};

export const Votes24: Story = {
  args: {
    segments: votes(187, 170, 4, 12),
    "aria-label": "Wynik głosowania",
  },
};

export const Answers16: Story = {
  args: { size: "small" },
};

export const Votes16: Story = {
  args: {
    size: "small",
    segments: votes(187, 170, 4, 12),
    "aria-label": "Wynik głosowania",
  },
};

export const Bills24: Story = {
  args: {
    segments: bills(368, 23, 21, 610, 182),
    "aria-label": "Stan ustaw",
  },
};

export const Bills16: Story = {
  args: {
    size: "small",
    segments: bills(368, 23, 21, 610, 182),
    "aria-label": "Stan ustaw",
  },
};

export const LegendSlash: Story = {
  args: { legend: "slash" },
};

export const NoLegend: Story = {
  args: { legend: "none" },
};

export const ZeroSegment: Story = {
  args: { segments: answers(14, 0, 1, 4) },
};

export const SingleSegment: Story = {
  args: { segments: answers(22, 0, 0, 0) },
};

export const AllZero: Story = {
  args: { segments: answers(0, 0, 0, 0) },
};

export const TinySegment: Story = {
  args: {
    segments: votes(369, 0, 4, 0),
    "aria-label": "Wynik głosowania",
  },
};
