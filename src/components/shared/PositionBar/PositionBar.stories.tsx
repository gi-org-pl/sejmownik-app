import type { Meta, StoryObj } from "@storybook/react-vite";
import { PositionBar } from "./PositionBar";

const meta = {
  title: "Shared/Data Visualization/PositionBar",
  component: PositionBar,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
A position on a scale: a round marker, a median tick and a band for the middle half of values. It only draws; it does not compute anything. Every number is a share of the scale (0-100) and is expected to be clamped already (\`Fact\` does that with \`getBarPositions\`).

The whole bar is \`aria-hidden\`. The value and its relation to the median are given as text by the parent.
`,
      },
    },
  },
  argTypes: {
    position: {
      description:
        "Where the marker sits, as a share of the scale (0-100). null: no data, the marker is not drawn.",
      control: { type: "range", min: 0, max: 100 },
      table: { type: { summary: "number | null" } },
    },
    medianPosition: {
      description:
        "Where the median tick sits, as a share of the scale (0-100).",
      control: { type: "range", min: 0, max: 100 },
      table: { type: { summary: "number" } },
    },
    typicalRange: {
      description:
        "Band for the middle half of values. Omit it to draw no band.",
      control: "object",
      table: { type: { summary: "{ from: number; to: number }" } },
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
  args: {
    position: 40,
    medianPosition: 50,
    typicalRange: { from: 33, to: 66 },
  },
} satisfies Meta<typeof PositionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoRange: Story = {
  args: { typicalRange: undefined },
};

export const AtStart: Story = {
  args: { position: 0 },
};

export const AtEnd: Story = {
  args: { position: 100 },
};

export const NoData: Story = {
  args: { position: null },
};

export const Big: Story = {
  args: { size: "big" },
};
