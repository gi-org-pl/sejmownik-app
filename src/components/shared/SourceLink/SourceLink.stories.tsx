import type { Meta, StoryObj } from "@storybook/react-vite";
import { SourceLink } from "./SourceLink";

const meta = {
  title: "Shared/SourceLink",
  component: SourceLink,
  parameters: {
    docs: {
      description: {
        component: `
Line with the source of the data. With \`href\` the text is a link, without it plain text.

`,
      },
    },
    layout: "padded",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof SourceLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: "Źródło: druk nr 2644, api.sejm.gov.pl",
  },
};

export const WithLink: Story = {
  args: {
    text: "Źródło: druk nr 2644, api.sejm.gov.pl",
    href: "https://api.sejm.gov.pl",
  },
};

export const PlainText: Story = {
  args: {
    text: "Źródło: api.sejm.gov.pl · stan na 20.10.2026",
  },
};

export const LongText: Story = {
  args: {
    text: "Źródło: sprawozdanie Komisji Finansów Publicznych o rządowym projekcie ustawy, druk nr 2644, api.sejm.gov.pl",
    href: "https://api.sejm.gov.pl",
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
