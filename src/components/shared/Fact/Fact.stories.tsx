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
  title: "Shared/Fact",
  component: Fact,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "One metric drawn as a bar with its value. `kind: fill` draws a share of a whole, `kind: position` draws a position on a scale with a median tick and a band for the middle half. `layout` is `stacked`, `inline` or `barOnly`, `size` is `normal` (bar 6) or `big` (bar 12).",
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
