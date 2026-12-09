import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { EducationLinkBanner } from "./EducationLinkBanner";
import type { EducationLinkBannerProps } from "./EducationLinkBanner.types";

const meta = {
  title: "Education/EducationLinkBanner",
  component: EducationLinkBanner,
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
  } satisfies EducationLinkBannerProps,
} satisfies Meta<typeof EducationLinkBanner>;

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
