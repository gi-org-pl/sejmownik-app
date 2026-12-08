import type { Meta, StoryObj } from "@storybook/react-vite";
import { RowStatus } from "./RowStatus";

const meta = {
  title: "Mps/RowStatus",
  component: RowStatus,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    tone: {
      control: "select",
      options: ["positive", "partial", "negative", "pending", "overdue"],
    },
  },
} satisfies Meta<typeof RowStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Positive: Story = {
  args: { tone: "positive", label: "Odpowiedź" },
};

export const Partial: Story = {
  args: { tone: "partial", label: "Odpowiedź częściowa" },
};

export const Negative: Story = {
  args: { tone: "negative", label: "Odmowa" },
};

export const Pending: Story = {
  args: { tone: "pending", label: "Zostało 9 dni" },
};

export const Overdue: Story = {
  args: { tone: "overdue", label: "Po terminie o 29 dni" },
};

export const AllTones: Story = {
  args: { tone: "positive", label: "Odpowiedź" },
  render: (args) => (
    <div className="flex flex-col items-start gap-3">
      <RowStatus {...args} />
      <RowStatus tone="partial" label="Odpowiedź częściowa" />
      <RowStatus tone="negative" label="Odmowa" />
      <RowStatus tone="pending" label="Zostało 9 dni" />
      <RowStatus tone="overdue" label="Po terminie o 29 dni" />
    </div>
  ),
};
