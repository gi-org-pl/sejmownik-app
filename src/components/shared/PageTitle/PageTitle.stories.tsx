import type { Meta, StoryObj } from "@storybook/react-vite";
import { PageTitle } from "./PageTitle";

const meta: Meta<typeof PageTitle> = {
  title: "Shared/PageTitle",
  component: PageTitle,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof PageTitle>;

export const Default: Story = {
  args: { title: "Posłowie" },
};
