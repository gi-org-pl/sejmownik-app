import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { MpProfileHeader } from "./MpProfileHeader";
import type { MpProfileHeaderProps } from "./MpProfileHeader.types";

const currentMp: MpProfileHeaderProps = {
  firstName: "Anna Maria",
  lastName: "Żukowska",
  photoUrl: null,
  clubName: "Koalicyjny Klub Parlamentarny Lewicy",
  clubHref: "/kluby/koalicyjny-klub-parlamentarny-lewicy",
  currentTermNumber: 10,
  terms: [8, 9, 10],
};

const meta = {
  title: "Mps/MpProfileHeader",
  component: MpProfileHeader,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Header of an MP profile page: photo, name, a link to the club and the list of terms with the current one marked. Presentational: the parent passes the data and the links.

`,
      },
    },
    layout: "fullscreen",
  },
  args: currentMp,
} satisfies Meta<typeof MpProfileHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

const photoUrl = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" fill="white"/><circle cx="64" cy="50" r="22" fill="currentColor"/><ellipse cx="64" cy="112" rx="36" ry="28" fill="currentColor"/></svg>`,
)}`;

export const Default: Story = {
  name: "Default (current MP, 3 terms)",
};

export const WithPhoto: Story = {
  name: "With photo",
  args: {
    photoUrl,
  },
};

export const LongName: Story = {
  name: "Long name",
  args: {
    firstName: "Aleksandra Konstantynopolitańczykówna",
    lastName: "Brzęczyszczykiewicz-Nowakowska",
  },
};

export const NoClub: Story = {
  name: "No club data",
  args: {
    clubName: null,
    clubHref: null,
  },
};

export const FormerMp: Story = {
  name: "Former MP",
  args: {
    terms: [9],
  },
};

export const NoTerms: Story = {
  name: "No terms data",
  args: {
    terms: [],
  },
};

export const AllTerms: Story = {
  name: "All terms",
  args: {
    terms: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
};
