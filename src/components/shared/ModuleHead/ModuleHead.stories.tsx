import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { ModuleHead } from "./ModuleHead";

const meta = {
  title: "Shared/ModuleHead",
  component: ModuleHead,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="max-w-140">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ModuleHead>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Wydatki",
    onInfoClick: fn(),
  },
};

export const TitleOnly: Story = {
  args: {
    title: "Głosowania",
  },
};

export const LongTitle: Story = {
  args: {
    title:
      "Wydatki biura poselskiego oraz sprawozdania z wykorzystania ryczałtu w bieżącej kadencji Sejmu",
    onInfoClick: fn(),
  },
};

export const InsideModule: Story = {
  args: {
    title: "Wydatki",
    as: "h2",
    infoLabel: "Skąd pochodzą te kwoty?",
    onInfoClick: fn(),
  },
  decorators: [
    (Story) => (
      <section className="flex flex-col gap-4 rounded-3xl border border-gi-light-gray-dark bg-white p-4">
        <Story />
        <p className="m-0 text-sm leading-5 text-gi-dark-gray">
          Przykładowa treść modułu.
        </p>
      </section>
    ),
  ],
};
