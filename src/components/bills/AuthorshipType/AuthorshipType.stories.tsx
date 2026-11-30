import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { AuthorshipType } from "./AuthorshipType";
import type { AuthorshipTypeProps } from "./AuthorshipType.types";

const meta = {
  title: "Bills/AuthorshipType",
  component: AuthorshipType,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
One line that says who submitted a bill. Without \`onClick\` it is plain text; with \`onClick\` it is a disclosure button with a chevron that opens the list of MPs, which the parent draws and whose state it passes as \`expanded\`. The parent words the submitter; an empty one renders nothing. The seven Figma types differ only in the submitter and in \`onClick\`.

### Types

\`\`\`ts
type AuthorshipTypeProps = {
  submitter: string; // "Rada Ministrów", "Senat RP", "Grupa posłów (17)"
  onClick?: () => void; // present = the line is a button
  expanded?: boolean; // state of the list; only used with onClick
  ariaControls?: string; // id of the list; only used with onClick
};
\`\`\`
        `,
      },
    },
  },
  args: {
    submitter: "Rada Ministrów",
  } satisfies AuthorshipTypeProps,
  decorators: [
    (Story) => (
      <div className="w-92">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AuthorshipType>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Government: Story = {};

export const SingleMp: Story = {
  args: { submitter: "Poseł na Sejm (1 wnioskodawca)", onClick: fn() },
};

export const GroupOfMps: Story = {
  args: { submitter: "Grupa posłów (17)", onClick: fn() },
};

export const GroupOfMpsExpanded: Story = {
  args: { submitter: "Grupa posłów (17)", onClick: fn(), expanded: true },
};

export const Senate: Story = {
  args: { submitter: "Senat RP" },
};

export const President: Story = {
  args: { submitter: "Prezydent RP" },
};

export const Committee: Story = {
  args: { submitter: "Komisja Polityki Społecznej i Rodziny" },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
};

export const Citizens: Story = {
  args: { submitter: "Komitet obywatelski" },
};
