import type { Meta, StoryObj } from "@storybook/react-vite";
import { SplitBar } from "./SplitBar";
import type { SplitBarSegment } from "./SplitBar.types";

const answers = (...values: number[]): SplitBarSegment[] => [
  { id: "full", label: "Udzielona", value: values[0], tone: "positive" },
  { id: "partial", label: "Częściowa", value: values[1], tone: "caution" },
  { id: "refused", label: "Odmowna", value: values[2], tone: "negative" },
  { id: "none", label: "Brak odpowiedzi", value: values[3], tone: "neutral" },
];

const votes = (...values: number[]): SplitBarSegment[] => [
  { id: "for", label: "Za", value: values[0], tone: "positive" },
  { id: "against", label: "Przeciw", value: values[1], tone: "negative" },
  { id: "abstain", label: "Wstrzymała się", value: values[2], tone: "caution" },
  { id: "absent", label: "Nie głosowała", value: values[3], tone: "neutral" },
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
          "One bar split into coloured parts, each as wide as its share, with a legend that names every part and gives its number. The legend is the accessible content; the bar is hidden from assistive technology.",
      },
    },
  },
  args: {
    segments: answers(14, 3, 1, 4),
    "aria-label": "Odpowiedzi na interpelacje",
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

export const Answers: Story = {};

export const Votes: Story = {
  args: {
    segments: votes(187, 170, 4, 12),
    "aria-label": "Jak głosowała",
  },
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
    "aria-label": "Jak głosowała",
  },
};

export const NarrowContainer: Story = {
  args: Votes.args,
  decorators: [
    (Story) => (
      <div className="w-60 max-w-full">
        <Story />
      </div>
    ),
  ],
};
