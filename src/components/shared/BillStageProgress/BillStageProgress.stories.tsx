import type { Meta, StoryObj } from "@storybook/react-vite";
import { BillStageProgress } from "./BillStageProgress";

const meta = {
  title: "Shared/BillStageProgress",
  component: BillStageProgress,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Progress bar over the legislative steps of a bill: \`totalSteps\` segments, filled up to \`currentStep\`. Empty \`currentStep\` means the bill has not started.

`,
      },
    },
  },
  args: {
    currentStep: 5,
    totalSteps: 6,
  },
} satisfies Meta<typeof BillStageProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Halfway: Story = {
  args: {
    currentStep: 3,
    totalSteps: 6,
  },
};

export const AllStagesCompleted: Story = {
  args: {
    currentStep: 6,
    totalSteps: 6,
  },
};
