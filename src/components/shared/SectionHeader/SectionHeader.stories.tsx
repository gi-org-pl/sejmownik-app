import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { SectionHeader } from "./SectionHeader";
import type { SectionHeaderNavigation } from "./SectionHeader.types";

const carousel = (
  flags: { previousDisabled?: boolean; nextDisabled?: boolean } = {},
): SectionHeaderNavigation => ({
  type: "carousel",
  onPrevious: fn(),
  onNext: fn(),
  ...flags,
});

const NAVIGATIONS: Record<string, SectionHeaderNavigation> = {
  none: { type: "none" },
  single: { type: "single", onClick: fn() },
  carousel: carousel(),
  carouselAtStart: carousel({ previousDisabled: true }),
  carouselAtEnd: carousel({ nextDisabled: true }),
};

const meta: Meta<typeof SectionHeader> = {
  title: "Shared/SectionHeader",
  component: SectionHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Section heading of a given level. `single`: one arrow (ArrowButton, named Zobacz więcej: {title}) that calls `onClick`; the parent decides what it does. `carousel`: two arrows that move the content below sideways; the parent owns the scrolling and passes the handlers and the disabled flags.",
      },
    },
  },
  args: { title: "Jak powstaje prawo", navigation: NAVIGATIONS.none },
  argTypes: {
    level: { control: "inline-radio", options: [1, 2, 3] },
    navigation: {
      control: "select",
      options: Object.keys(NAVIGATIONS),
      mapping: NAVIGATIONS,
    },
  },
};

export default meta;
type Story = StoryObj<typeof SectionHeader>;

export const NoArrows: Story = {};

export const Single: Story = {
  args: { navigation: NAVIGATIONS.single },
};

export const Carousel: Story = {
  args: { navigation: NAVIGATIONS.carousel },
};

export const CarouselDisabled: Story = {
  render: (args) => (
    <div className="flex flex-col gap-8">
      <SectionHeader {...args} navigation={NAVIGATIONS.carouselAtStart} />
      <SectionHeader {...args} navigation={NAVIGATIONS.carouselAtEnd} />
    </div>
  ),
};

export const LongTitle: Story = {
  args: {
    title:
      "Co się zmieni po wejściu w życie ustawy o zmianie niektórych ustaw w związku z deregulacją",
    navigation: NAVIGATIONS.carousel,
  },
};

export const LongTitleSingle: Story = {
  args: {
    title:
      "Co się zmieni po wejściu w życie ustawy o zmianie niektórych ustaw w związku z deregulacją",
    navigation: NAVIGATIONS.single,
  },
};
