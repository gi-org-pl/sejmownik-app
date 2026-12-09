import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter, useLocation } from "react-router";
import { MpTabs } from "./MpTabs";
import type { MpTab, MpTabsProps } from "./MpTabs.types";

const TABS: MpTab[] = [
  { id: "overview", label: "Przegląd", href: "/poslowie/1" },
  { id: "votings", label: "Głosowania", href: "/poslowie/1/glosowania" },
  { id: "speeches", label: "Wystąpienia", href: "/poslowie/1/wystapienia" },
  {
    id: "interpellations",
    label: "Interpelacje",
    href: "/poslowie/1/interpelacje",
  },
  { id: "committees", label: "Komisje", href: "/poslowie/1/komisje" },
  { id: "expenses", label: "Wydatki", href: "/poslowie/1/wydatki" },
  { id: "contact", label: "Kontakt", href: "/poslowie/1/kontakt" },
];

const RoutedMpTabs = ({ tabs, activeId }: MpTabsProps) => {
  const { pathname } = useLocation();
  const currentTab = tabs.find((tab) => tab.href === pathname);

  return <MpTabs tabs={tabs} activeId={currentTab?.id ?? activeId} />;
};

const meta = {
  title: "Mps/MpTabs",
  component: MpTabs,
  render: (args) => <RoutedMpTabs {...args} />,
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
Tabs of an MP profile. Each tab is a link, and \`activeId\` marks the current one. Presentational: the parent builds the tabs and the hrefs.

`,
      },
    },
    layout: "padded",
  },
  args: {
    tabs: TABS,
    activeId: "overview",
  },
} satisfies Meta<typeof MpTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {};

export const Votings: Story = {
  args: { activeId: "votings" },
};

export const LastTab: Story = {
  args: { activeId: "contact" },
};

export const FewerTabs: Story = {
  args: {
    tabs: TABS.filter((tab) =>
      ["overview", "votings", "contact"].includes(tab.id),
    ),
  },
};
