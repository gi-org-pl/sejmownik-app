import type { Meta, StoryObj } from "@storybook/react-vite";
import { VOTES } from "@/constants/votes";
import { VoteIcon } from "./VoteIcon";
import { VOTE_ICON_SIZES } from "./VoteIcon.constants";
import type { VoteIconProps } from "./VoteIcon.types";

const meta = {
  title: "Shared/Icons and Badges/VoteIcon",
  component: VoteIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
The one source of vote icons. Meaning comes from the glyph shape **and** the colour. Without \`label\` the icon is hidden from assistive tech, so the text next to it carries the meaning.
        `,
      },
    },
  },
  args: {
    vote: "yes",
    size: 24,
  } satisfies VoteIconProps,
  argTypes: {
    vote: {
      description:
        'Recorded vote: `"yes"` | `"no"` | `"abstain"` | `"absent"`, or `null` when none is recorded (empty outlined circle).',
      control: "select",
      options: [...VOTES, null],
      table: {
        type: {
          summary: "Vote | null",
          detail: '"yes" | "no" | "abstain" | "absent" | null',
        },
      },
    },
    size: {
      description: "Icon size in pixels.",
      control: "select",
      options: VOTE_ICON_SIZES,
      table: {
        type: { summary: "16 | 24 | 32" },
        defaultValue: { summary: "24" },
      },
    },
    label: {
      description:
        'Accessible name. When given, the icon is announced as `role="img"`; otherwise it is `aria-hidden`.',
      control: "text",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: undefined },
      },
    },
  },
} satisfies Meta<typeof VoteIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLabel: Story = {
  name: "Z etykietą",
  args: { vote: "no", label: "Przeciw" },
};

export const AllVotes: Story = {
  name: "Wszystkie głosy",
  render: () => (
    <div className="grid grid-cols-4 items-center justify-items-center gap-6">
      {VOTE_ICON_SIZES.map((size) =>
        VOTES.map((vote) => (
          <VoteIcon key={`${vote}-${size}`} vote={vote} size={size} />
        )),
      )}
    </div>
  ),
};

export const NoData: Story = {
  name: "Brak danych",
  render: () => (
    <div className="flex items-center gap-6">
      {VOTE_ICON_SIZES.map((size) => (
        <VoteIcon key={size} vote={null} size={size} />
      ))}
    </div>
  ),
};
