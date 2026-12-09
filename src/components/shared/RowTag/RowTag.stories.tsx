import type { Meta, StoryObj } from "@storybook/react-vite";
import { RowTag } from "./RowTag";

const meta = {
  title: "Shared/RowTag",
  component: RowTag,
  parameters: {
    docs: {
      description: {
        component: `
Small tag in a list row, e.g. a date or a topic. Its text is passed as \`children\`.

`,
      },
    },
    layout: "padded",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof RowTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "12.09.2026",
  },
};

export const Pair: Story = {
  args: {
    children: "12.09.2026",
  },
  render: (args) => (
    <div className="flex gap-1.5">
      <RowTag {...args} />
      <RowTag>posiedzenie 64</RowTag>
    </div>
  ),
};

export const LongText: Story = {
  args: {
    children:
      "Do: Ministra Rodziny, Pracy i Polityki Społecznej oraz Ministra Zdrowia",
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};

export const Sentence: Story = {
  args: {
    children: "posiedzenie komisji nr 14",
  },
};
