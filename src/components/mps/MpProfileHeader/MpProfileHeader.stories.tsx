import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { MpProfileHeader } from "./MpProfileHeader";
import type { MpProfileHeaderReadyProps } from "./MpProfileHeader.types";

const currentMp: MpProfileHeaderReadyProps = {
  firstName: "Anna Maria",
  lastName: "Żukowska",
  clubName: "Lewica",
  clubHref: "/kluby/lewica",
  currentTermNumber: 10,
  terms: [8, 9, 10],
};

const MOBILE = { viewport: { value: "mobile1" } };

const meta: Meta<typeof MpProfileHeader> = {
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
Header of an MP profile page: initials circle, name, club and terms with the current one marked. From \`md\` the club is a PartyLogo with its name; below \`md\` only the logo, in the corner of the circle. Presentational: the parent passes the data and the links.
`,
      },
    },
    layout: "padded",
  },
  args: currentMp,
};

export default meta;
type Story = StoryObj<typeof MpProfileHeader>;

export const Desktop: Story = {};

export const DesktopLoading: Story = {
  args: { loading: true },
};

export const Mobile: Story = {
  args: { clubName: "Koalicja Obywatelska", clubHref: "/kluby/ko" },
  globals: MOBILE,
};

export const MobileLoading: Story = {
  args: { loading: true },
  globals: MOBILE,
};

export const NoClub: Story = {
  args: { clubName: null, clubHref: null },
};

export const NoTerms: Story = {
  args: { terms: [] },
};

export const LongName: Story = {
  args: {
    firstName: "Aleksandra Konstantynopolitańczykówna",
    lastName: "Brzęczyszczykiewicz-Nowakowska",
  },
};

export const WithoutAvatar: Story = {
  args: { showAvatar: false },
};
