import type { Meta, StoryObj } from "@storybook/react-vite";
import { InterpellationStatus } from "./InterpellationStatus";

const meta = {
  title: "Shared/Icons and Badges/InterpellationStatus",
  component: InterpellationStatus,
  parameters: {
    docs: {
      description: {
        component: `
Status of an interpellation: a round icon and a bold label. The icon and its colour depend on \`status\`; the label is passed by the parent. With an empty label nothing is rendered. An unknown \`status\` shows the label without an icon.
`,
      },
    },
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    status: {
      control: "select",
      options: ["positive", "partial", "negative", "pending", "overdue"],
    },
  },
} satisfies Meta<typeof InterpellationStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Positive: Story = {
  args: { status: "positive", label: "Odpowiedź" },
};

export const Partial: Story = {
  args: { status: "partial", label: "Odpowiedź częściowa" },
};

export const Negative: Story = {
  args: { status: "negative", label: "Odmowa" },
};

export const Pending: Story = {
  args: { status: "pending", label: "Zostało 9 dni" },
};

export const Overdue: Story = {
  args: { status: "overdue", label: "Po terminie o 29 dni" },
};

export const AllStatuses: Story = {
  args: { status: "positive", label: "Odpowiedź" },
  render: (args) => (
    <div className="flex flex-col items-start gap-3">
      <InterpellationStatus {...args} />
      <InterpellationStatus status="partial" label="Odpowiedź częściowa" />
      <InterpellationStatus status="negative" label="Odmowa" />
      <InterpellationStatus status="pending" label="Zostało 9 dni" />
      <InterpellationStatus status="overdue" label="Po terminie o 29 dni" />
    </div>
  ),
};
