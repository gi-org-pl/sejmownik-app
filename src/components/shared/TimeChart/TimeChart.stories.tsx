import type { Meta, StoryObj } from "@storybook/react-vite";
import { TimeChart } from "./TimeChart";
import { series, TERM } from "./TimeChart.fixtures";

const meta = {
  title: "Shared/Data Visualization/TimeChart",
  component: TimeChart,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A column chart with one column per month, a whole-number value axis and the years marked. It is exposed as an image with a description, and every value is also listed in a visually hidden table. A narrow container scrolls the plot horizontally.",
      },
    },
  },
  args: {
    points: TERM,
    "aria-label": "Interpelacje w miesiącu",
  },
} satisfies Meta<typeof TimeChart>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DefaultName: Story = {
  args: { "aria-label": undefined },
};

export const HigherValues: Story = {
  args: {
    points: series(
      "2024-01",
      [4, 12, 7, 0, 23, 31, 18, 9, 37, 14, 6, 21, 11, 2],
    ),
  },
};

export const AllZero: Story = {
  args: {
    points: series(
      "2024-01",
      Array.from({ length: 18 }, () => 0),
    ),
  },
};

export const SingleMonth: Story = {
  args: { points: series("2024-03", [2]) },
};

export const ShortSeries: Story = {
  args: { points: series("2024-03", [1, 3, 0, 2, 4]) },
};

export const MissingMonth: Story = {
  args: {
    points: series("2024-01", [2, 1, 3, 2, 1, 2]).filter(
      ({ month }) => month !== "2024-03",
    ),
  },
};

export const NoData: Story = {
  args: { points: [] },
};
