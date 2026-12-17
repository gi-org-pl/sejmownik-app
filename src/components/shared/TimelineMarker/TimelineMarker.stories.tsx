import type { Meta, StoryObj } from "@storybook/react-vite";
import { TimelineMarker } from "./TimelineMarker";
import { TIMELINE_STATES } from "./TimelineMarker.constants";

const meta = {
  title: "Shared/Icons and Badges/TimelineMarker",
  component: TimelineMarker,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The 24px circle that marks a stage or event on a timeline: done, current, pending, rejected (also a vote against) or voted for. Decorative: the step or event text carries the state. The check and cross are the shared src/assets/vectors/check.svg and cross.svg, also used by VoteIcon, VoteAxis and VoteSplitBar, so changing them changes those components too.",
      },
    },
  },
  argTypes: {
    state: { control: "inline-radio", options: TIMELINE_STATES },
  },
  args: { state: "done" },
} satisfies Meta<typeof TimelineMarker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Done: Story = {};

export const Current: Story = { args: { state: "current" } };

export const Pending: Story = { args: { state: "pending" } };

export const Rejected: Story = { args: { state: "rejected" } };

export const VotedFor: Story = { args: { state: "votedFor" } };

export const AllStates: Story = {
  render: () => (
    <div className="flex gap-6">
      {TIMELINE_STATES.map((state) => (
        <TimelineMarker key={state} state={state} />
      ))}
    </div>
  ),
};
