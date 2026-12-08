import type { Meta, StoryObj } from "@storybook/react-vite";
import { RowKind } from "./RowKind";

const meta = {
  title: "Mps/RowKind",
  component: RowKind,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    kind: {
      control: "select",
      options: ["debate", "statement", "question", "procedural"],
    },
  },
} satisfies Meta<typeof RowKind>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Debate: Story = {
  args: { kind: "debate", label: "Debata" },
};

export const Statement: Story = {
  args: { kind: "statement", label: "Oświadczenie" },
};

export const Question: Story = {
  args: { kind: "question", label: "Pytanie" },
};

export const Procedural: Story = {
  args: { kind: "procedural", label: "Sprawa formalna" },
};

export const LongLabel: Story = {
  args: {
    kind: "procedural",
    label:
      "Sprawa formalna dotycząca przerwy w obradach i zwołania Konwentu Seniorów",
  },
  render: (args) => (
    <div className="w-56">
      <RowKind {...args} />
    </div>
  ),
};

export const AllKinds: Story = {
  args: { kind: "debate", label: "Debata" },
  render: (args) => (
    <div className="flex flex-col items-start gap-3">
      <RowKind {...args} />
      <RowKind kind="statement" label="Oświadczenie" />
      <RowKind kind="question" label="Pytanie" />
      <RowKind kind="procedural" label="Sprawa formalna" />
    </div>
  ),
};
