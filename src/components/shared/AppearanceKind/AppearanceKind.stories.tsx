import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppearanceKind } from "./AppearanceKind";

const meta = {
  title: "Shared/Icons and Badges/AppearanceKind",
  component: AppearanceKind,
  parameters: {
    docs: {
      description: {
        component: `
Kind of a parliamentary appearance: a round icon and a bold label. The icon depends on \`kind\`; the label is passed by the parent. With an empty label nothing is rendered. An unknown \`kind\` shows the label without an icon.
`,
      },
    },
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    kind: {
      control: "select",
      options: ["debate", "statement", "question", "procedural"],
    },
  },
} satisfies Meta<typeof AppearanceKind>;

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
      <AppearanceKind {...args} />
    </div>
  ),
};

export const AllKinds: Story = {
  args: { kind: "debate", label: "Debata" },
  render: (args) => (
    <div className="flex flex-col items-start gap-3">
      <AppearanceKind {...args} />
      <AppearanceKind kind="statement" label="Oświadczenie" />
      <AppearanceKind kind="question" label="Pytanie" />
      <AppearanceKind kind="procedural" label="Sprawa formalna" />
    </div>
  ),
};
