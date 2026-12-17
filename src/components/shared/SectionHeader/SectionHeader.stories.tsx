import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { SectionHeader } from "./SectionHeader";

const meta: Meta<typeof SectionHeader> = {
  title: "Shared/SectionHeader",
  component: SectionHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Section heading of a given level, optionally with arrows that move the content below sideways. The parent owns the scrolling and passes the handlers and the disabled flags.",
      },
    },
  },
  args: { title: "Jak powstaje prawo" },
  argTypes: {
    level: { control: "inline-radio", options: [1, 2, 3] },
  },
};

export default meta;
type Story = StoryObj<typeof SectionHeader>;

export const TwoArrows: Story = {
  args: {
    navigation: { type: "both", onPrevious: fn(), onNext: fn() },
  },
};

export const OneArrow: Story = {
  args: { navigation: { type: "next", onNext: fn() } },
};

export const NoArrows: Story = {};

export const Disabled: Story = {
  render: (args) => (
    <div className="flex flex-col gap-8">
      <SectionHeader
        {...args}
        navigation={{
          type: "both",
          onPrevious: fn(),
          onNext: fn(),
          previousDisabled: true,
        }}
      />
      <SectionHeader
        {...args}
        navigation={{
          type: "both",
          onPrevious: fn(),
          onNext: fn(),
          nextDisabled: true,
        }}
      />
    </div>
  ),
};

export const LongTitle: Story = {
  args: {
    title:
      "Co się zmieni po wejściu w życie ustawy o zmianie niektórych ustaw w związku z deregulacją",
    navigation: { type: "both", onPrevious: fn(), onNext: fn() },
  },
};
