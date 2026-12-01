import type { Meta, StoryObj } from "@storybook/react-vite";
import { PositionBar } from "./PositionBar";

const meta = {
  title: "Shared/PositionBar",
  component: PositionBar,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A position on a scale: a marker, a median tick and a band for the middle half. Every number is a share of the scale (0-100) and is expected to be clamped already.",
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
