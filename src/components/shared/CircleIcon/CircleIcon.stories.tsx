import type { Meta, StoryObj } from "@storybook/react-vite";
import documentIcon from "@/assets/icons/document.svg";
import infoIcon from "@/assets/icons/info.svg";
import linkIcon from "@/assets/icons/link.svg";
import usersIcon from "@/assets/icons/users.svg";
import { CircleIcon } from "./CircleIcon";

const meta = {
  title: "Shared/CircleIcon",
  component: CircleIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Decorative 24px icon in an ash circle, used next to text (AiNote, SourceLink, AuthorshipType, BillDocumentRow, ReportRow, AppearanceKindIcon). Hidden from assistive technology. `forcedColor` names the system colour the icon takes in forced colours: `link` inside a link, `button` inside a button, `text` elsewhere.",
      },
    },
  },
  args: { iconUrl: infoIcon, forcedColor: "text" },
  argTypes: {
    forcedColor: {
      control: "inline-radio",
      options: ["link", "button", "text"],
    },
  },
} satisfies Meta<typeof CircleIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Icons: Story = {
  render: () => (
    <div className="flex gap-4">
      {[infoIcon, linkIcon, documentIcon, usersIcon].map((icon) => (
        <CircleIcon key={icon} iconUrl={icon} />
      ))}
    </div>
  ),
};
