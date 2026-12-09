import type { Meta, StoryObj } from "@storybook/react-vite";
import { VoteAxis } from "./VoteAxis";
import type { VoteAxisProps } from "./VoteAxis.types";

const meta = {
  title: "Shared/Data Visualization/VoteAxis",
  component: VoteAxis,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Two-sided result bar: votes for (tick, left) against votes against (cross, right). It fills the width of its parent; each side's width is its share of the total. The bar is one image with a text alternative, not interactive.

\`\`\`ts
type VoteAxisProps = {
  forCount: number;
  againstCount: number;
  gap?: boolean; // default true
  "aria-label"?: string;
};
\`\`\`

Invalid counts (negative, NaN, non-integer, missing) are treated as 0 and logged in development.
        `,
      },
    },
  },
  args: {
    forCount: 187,
    againstCount: 174,
    gap: true,
    "aria-label": "Wynik głosowania w Sejmie",
  } satisfies VoteAxisProps,
  argTypes: {
    forCount: {
      description: "Votes for.",
      control: "number",
      table: { type: { summary: "number" } },
    },
    againstCount: {
      description: "Votes against.",
      control: "number",
      table: { type: { summary: "number" } },
    },
    gap: {
      description:
        '`true` = two separate pills with a gap (Figma "Z przerwą"); `false` = sides meet in the middle ("Bez przerwy").',
      control: "boolean",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    "aria-label": {
      description: "What is voted on; placed in front of the numbers.",
      control: "text",
      table: { type: { summary: "string" } },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-140 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof VoteAxis>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithGap: Story = {
  args: { forCount: 187, againstCount: 174, gap: true },
};

export const NoGap: Story = {
  args: { forCount: 187, againstCount: 174, gap: false },
};

export const Equal: Story = {
  args: { forCount: 100, againstCount: 100 },
};

export const OneSideZero: Story = {
  args: { forCount: 230, againstCount: 0 },
};

export const TinySide: Story = {
  args: { forCount: 3, againstCount: 397 },
};

export const BothZero: Story = {
  args: { forCount: 0, againstCount: 0 },
};

export const Narrow: Story = {
  args: { forCount: 187, againstCount: 174 },
  decorators: [
    (Story) => (
      <div className="w-60 max-w-full">
        <Story />
      </div>
    ),
  ],
};

export const LargeNumbers: Story = {
  args: { forCount: 12_345, againstCount: 6789 },
};
