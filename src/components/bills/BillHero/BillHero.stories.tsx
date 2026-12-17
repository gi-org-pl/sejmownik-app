import type { Meta, StoryObj } from "@storybook/react-vite";
import { BillHero } from "./BillHero";

const meta = {
  title: "Bills/BillHero",
  component: BillHero,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Header of a bill details page: what the bill does in plain words (the page h1), its official title, the submitter and the project type. A missing submitter or project type drops its line.",
      },
    },
  },
  args: {
    plainTitle: "Artyści zawodowi dostaną dopłatę do składek ZUS",
    title:
      "Rządowy projekt ustawy o zabezpieczeniu socjalnym osób wykonujących zawód artystyczny",
    submitter: "Rada Ministrów",
    projectType: "Projekt rządowy",
  },
} satisfies Meta<typeof BillHero>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Mobile: Story = {
  globals: { viewport: { value: "mobile1" } },
};

export const LongTitles: Story = {
  args: {
    plainTitle:
      "Gminy dostaną więcej pieniędzy na opiekę nad dziećmi do lat trzech i na nowe miejsca w żłobkach",
    title:
      "Poselski projekt ustawy o zmianie ustawy o opiece nad dziećmi w wieku do lat 3 oraz niektórych innych ustaw w związku z wprowadzeniem programu Aktywny Maluch na lata 2026–2030",
  },
};

export const NoSubmitter: Story = {
  args: { submitter: null },
};
