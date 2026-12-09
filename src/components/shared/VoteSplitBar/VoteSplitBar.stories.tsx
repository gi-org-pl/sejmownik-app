import type { Meta, StoryObj } from "@storybook/react-vite";
import { VoteSplitBar } from "./VoteSplitBar";
import type { VoteSplitBarProps } from "./VoteSplitBar.types";

const meta = {
  title: "Shared/Data Visualization/VoteSplitBar",
  component: VoteSplitBar,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
One bar split into votes for, against and abstained, with an optional marker saying how the group voted. The marker comes from the parent and is never computed. It fills the width of its parent, draws no numbers and is not interactive.

\`\`\`ts
type VoteSplitBarProps = {
  forCount: number;
  againstCount: number;
  abstainCount: number;
  absentCount: number;
  result: "for" | "against" | "abstain" | "none";
  fill?: "partial" | "full"; // default "partial"
  "aria-label"?: string;
};
\`\`\`

Invalid counts (negative, NaN, non-integer, missing) are treated as 0 and an unknown result as "none"; both are logged in development.
        `,
      },
    },
  },
  args: {
    forCount: 136,
    againstCount: 1,
    abstainCount: 0,
    absentCount: 19,
    result: "for",
    fill: "partial",
    "aria-label": "Podział głosów klubu KO",
  } satisfies VoteSplitBarProps,
  argTypes: {
    forCount: { description: "Votes for.", control: "number" },
    againstCount: { description: "Votes against.", control: "number" },
    abstainCount: { description: "Abstentions.", control: "number" },
    absentCount: {
      description: "Did not vote: the empty part of the partial bar.",
      control: "number",
    },
    result: {
      description: "The marker at the start of the bar.",
      control: "inline-radio",
      options: ["for", "against", "abstain", "none"],
    },
    fill: {
      description: "Whether people who did not vote take part of the bar.",
      control: "inline-radio",
      options: ["partial", "full"],
      table: { defaultValue: { summary: "partial" } },
    },
    "aria-label": {
      description: "What is split; placed in front of the numbers.",
      control: "text",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-140 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof VoteSplitBar>;

export default meta;

type Story = StoryObj<typeof meta>;

const AGAINST_ARGS = {
  forCount: 18,
  againstCount: 135,
  abstainCount: 9,
  absentCount: 18,
  result: "against",
} as const;

const ABSTAIN_ARGS = {
  forCount: 27,
  againstCount: 18,
  abstainCount: 108,
  absentCount: 27,
  result: "abstain",
} as const;

export const ForPartial: Story = {};

export const ForFull: Story = {
  args: { fill: "full" },
};

export const AgainstPartial: Story = {
  args: AGAINST_ARGS,
};

export const AgainstFull: Story = {
  args: { ...AGAINST_ARGS, fill: "full" },
};

export const AbstainPartial: Story = {
  args: ABSTAIN_ARGS,
};

export const AbstainFull: Story = {
  args: { ...ABSTAIN_ARGS, fill: "full" },
};

export const NonePartial: Story = {
  args: { result: "none" },
};

export const NoneFull: Story = {
  args: { result: "none", fill: "full" },
};

export const ZeroSegment: Story = {
  args: { forCount: 100, againstCount: 0, abstainCount: 40, absentCount: 16 },
};

export const TinySegment: Story = {
  args: { forCount: 150, againstCount: 3, abstainCount: 0, absentCount: 3 },
};

export const AllZero: Story = {
  args: {
    forCount: 0,
    againstCount: 0,
    abstainCount: 0,
    absentCount: 0,
    result: "against",
  },
};

export const Narrow: Story = {
  args: AGAINST_ARGS,
  decorators: [
    (Story) => (
      <div className="w-60 max-w-full">
        <Story />
      </div>
    ),
  ],
};
