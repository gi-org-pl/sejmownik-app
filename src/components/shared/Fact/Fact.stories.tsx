import type { Meta, StoryObj } from "@storybook/react-vite";
import { Fact } from "./Fact";

const POSITION_ARGS = {
  kind: "position",
  label: "Interpelacje",
  value: 0,
  position: 40,
  medianPosition: 50,
  typicalRange: { from: 33, to: 66 },
} as const;

const meta: Meta<typeof Fact> = {
  title: "Shared/Data Visualization/Fact",
  component: Fact,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
One metric drawn as a bar with its value: a label, the value as text and a bar. Presentational: the parent decides the numbers and passes them already computed.
`,
      },
    },
  },
  argTypes: {
    kind: {
      description:
        "What the bar shows: fill (a share of a whole) or position (a position against the median).",
      control: "inline-radio",
      options: ["fill", "position"],
      table: { type: { summary: '"fill" | "position"' } },
    },
    label: {
      description:
        "Name of the metric. Comes from the parent, already translated.",
      control: "text",
      table: { type: { summary: "string" } },
    },
    layout: {
      description:
        "Where the label and the value sit: above the bar, in one row with it, or hidden (bar only).",
      control: "inline-radio",
      options: ["stacked", "inline", "barOnly"],
      table: {
        type: { summary: '"stacked" | "inline" | "barOnly"' },
        defaultValue: { summary: '"stacked"' },
      },
    },
    size: {
      description: "Size of the bar: normal (bar 6px) or big (bar 12px).",
      control: "inline-radio",
      options: ["normal", "big"],
      table: {
        type: { summary: '"normal" | "big"' },
        defaultValue: { summary: '"normal"' },
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 256, maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Fact>;

const inlineDecorator: NonNullable<Story["decorators"]> = [
  (Story) => (
    <div style={{ width: 270, maxWidth: "100%" }}>
      <Story />
    </div>
  ),
];

export const FillStacked: Story = {
  args: { kind: "fill", label: "Głosowania", percent: 98 },
};

export const FillInline: Story = {
  args: { kind: "fill", label: "Głosowania", percent: 98, layout: "inline" },
  decorators: inlineDecorator,
};

export const FillBarOnly: Story = {
  args: { kind: "fill", label: "Głosowania", percent: 98, layout: "barOnly" },
};

export const FillNoData: Story = {
  args: { kind: "fill", label: "Głosowania", percent: null },
};

export const PositionStacked: Story = {
  args: POSITION_ARGS,
};

export const PositionInline: Story = {
  args: { ...POSITION_ARGS, layout: "inline" },
  decorators: inlineDecorator,
};

export const PositionBarOnly: Story = {
  args: { ...POSITION_ARGS, layout: "barOnly" },
};

export const PositionHigh: Story = {
  args: { ...POSITION_ARGS, value: 117, position: 96 },
};

export const PositionNoData: Story = {
  args: { ...POSITION_ARGS, value: null, position: null },
};

export const FillBig: Story = {
  args: {
    kind: "fill",
    label: "Głosowania",
    percent: 80,
    layout: "barOnly",
    size: "big",
  },
};

export const PositionBig: Story = {
  args: { ...POSITION_ARGS, layout: "barOnly", size: "big" },
};

export const LongLabel: Story = {
  args: {
    kind: "fill",
    label: "Udział we wszystkich głosowaniach w bieżącej kadencji Sejmu",
    percent: 87,
  },
};
