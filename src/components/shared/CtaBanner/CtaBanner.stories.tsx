import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { CtaBanner } from "./CtaBanner";
import type { CtaBannerProps } from "./CtaBanner.types";

const meta = {
  title: "Shared/CtaBanner",
  component: CtaBanner,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Closing banner that leads to an explanation. The whole banner is one link and the arrow is decorative. The parent translates `title` and `description`. If any prop is empty, nothing is rendered.",
      },
    },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    title: "Co oznacza „bunt” w klubie?",
    description:
      "Dyscyplina klubowa, głosowanie sumienia, wstrzymanie się. Wyjaśniamy na przykładach.",
    href: "/zrozum",
  } satisfies CtaBannerProps,
} satisfies Meta<typeof CtaBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongText: Story = {
  args: {
    title:
      "Co oznacza „bunt” w klubie i czym różni się od głosowania zgodnego z sumieniem posła w sprawach światopoglądowych?",
    description:
      "Dyscyplina klubowa, głosowanie sumienia, wstrzymanie się i nieobecność na sali. Wyjaśniamy na przykładach, kiedy klub może wyciągnąć konsekwencje, jak liczymy głosy odmienne od większości klubu i dlaczego sam wynik głosowania nie mówi jeszcze, co kierowało posłem.",
  },
};

export const NarrowContainer: Story = {
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};
