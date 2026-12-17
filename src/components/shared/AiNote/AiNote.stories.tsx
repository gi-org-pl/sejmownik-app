import type { Meta, StoryObj } from "@storybook/react-vite";
import { AiNote } from "./AiNote";

const meta = {
  title: "Shared/AiNote",
  component: AiNote,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Inline note under an AI summary: an info icon and a disclaimer that the summary may contain mistakes. Without `text` (or with an empty one) it shows the default copy.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-140 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AiNote>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CustomText: Story = {
  args: {
    text: "Streszczenie przygotowała sztuczna inteligencja na podstawie uzasadnienia projektu.",
  },
};

export const Narrow: Story = {
  args: {
    text: "Podsumowanie przygotowała sztuczna inteligencja na podstawie uzasadnienia projektu, opinii komisji i sprawozdań. Może zawierać błędy i uproszczenia, wiążący jest wyłącznie tekst ustawy opublikowany w Dzienniku Ustaw.",
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};
