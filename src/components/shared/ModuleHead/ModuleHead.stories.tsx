import { Modal } from "@gi-org-pl/athena";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { ModuleHead } from "./ModuleHead";
import type { ModuleHeadProps } from "./ModuleHead.types";

const ModuleHeadWithModal = ({ onInfoClick, ...props }: ModuleHeadProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleInfoClick = () => {
    onInfoClick?.();
    setIsOpen(true);
  };

  return (
    <>
      <ModuleHead {...props} onInfoClick={handleInfoClick} />
      <Modal
        title={props.title}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        Przykładowe wyjaśnienie. Właściwą treść przekazuje rodzic modułu.
      </Modal>
    </>
  );
};

const meta = {
  title: "Shared/ModuleHead",
  component: ModuleHead,
  parameters: {
    docs: {
      description: {
        component: `
Heading of a page module, with an optional info button. The button appears when \`onInfoClick\` is given and is named by \`infoLabel\`. \`as\` sets the heading level.

`,
      },
    },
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
  render: (args) => <ModuleHeadWithModal {...args} />,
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
  render: (args) => <ModuleHeadWithModal {...args} />,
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
