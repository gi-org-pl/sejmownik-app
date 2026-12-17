import type { Meta, StoryObj } from "@storybook/react-vite";
import mpsIcon from "@/assets/vectors/mps-icon.svg";
import { PartyLogo } from "./PartyLogo";
import type { PartyLogoProps } from "./PartyLogo.types";

const meta = {
  title: "Shared/PartyLogo",
  component: PartyLogo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
A party shown by its logo, optionally with its name. Logo and name come from the data; there is no variant per party.
        `,
      },
    },
  },
  args: {
    name: "Partia Przykładowa",
    size: "large",
    showName: false,
  } satisfies PartyLogoProps,
  argTypes: {
    name: { description: "Party name, shown in full.", control: "text" },
    logoSrc: {
      description: "Logo image URL. Absent or broken = letter circle.",
      control: "text",
    },
    size: {
      description: "Logo size: 32 px (`large`) or 16 px (`small`).",
      control: "inline-radio",
      options: ["large", "small"],
      table: { defaultValue: { summary: "large" } },
    },
    showName: {
      description: "Shows the name next to the logo.",
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    wrapName: {
      description:
        "With `showName`, wraps a long name onto more lines instead of truncating it.",
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
  },
} satisfies Meta<typeof PartyLogo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const LargeLogoOnly: Story = {
  name: "Large, logo only",
  args: { size: "large", showName: false },
};

export const SmallLogoOnly: Story = {
  name: "Small, logo only",
  args: { size: "small", showName: false },
};

export const LargeWithName: Story = {
  name: "Large, with name",
  args: { size: "large", showName: true },
};

export const SmallWithName: Story = {
  name: "Small, with name",
  args: { size: "small", showName: true },
};

export const WrappedLongName: Story = {
  name: "Large, long name wrapped",
  args: {
    size: "large",
    showName: true,
    wrapName: true,
    name: "Polskie Stronnictwo Ludowe – Trzecia Droga – Koalicja Polska",
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};

export const WithImage: Story = {
  name: "With image",
  args: { logoSrc: mpsIcon, showName: true },
};

export const BrokenImage: Story = {
  name: "Broken image",
  args: { logoSrc: "https://invalid.example/missing.png", showName: true },
};

export const LongName: Story = {
  name: "Long name",
  args: {
    name: "Wyobrażone Stowarzyszenie Przykładowych Obywateli - Koalicja Testowa",
    showName: true,
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
