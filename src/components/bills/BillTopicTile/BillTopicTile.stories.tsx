import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import billsIcon from "@/assets/vectors/bills-icon.svg";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { BillTopicTile } from "./BillTopicTile";
import type { BillTopicTileProps } from "./BillTopicTile.types";

const topicIcon = (
  <span
    className={`${LINK_ICON_MASK_CLASS_NAME} mask-contain`}
    style={getIconMaskStyle(billsIcon)}
  />
);

const TOPICS: BillTopicTileProps[] = [
  {
    topic: "Podatki i finanse",
    billsCount: 128,
    icon: topicIcon,
    href: "/ustawy?temat=podatki-i-finanse",
  },
  {
    topic: "Zdrowie",
    billsCount: 64,
    icon: topicIcon,
    href: "/ustawy?temat=zdrowie",
  },
  {
    topic: "Edukacja i nauka",
    billsCount: 37,
    icon: topicIcon,
    href: "/ustawy?temat=edukacja-i-nauka",
  },
  {
    topic: "Bezpieczeństwo",
    billsCount: 21,
    icon: topicIcon,
    href: "/ustawy?temat=bezpieczenstwo",
  },
  {
    topic: "Rolnictwo",
    billsCount: 1,
    icon: topicIcon,
    href: "/ustawy?temat=rolnictwo",
  },
  {
    topic: "Kultura i sport",
    billsCount: 0,
    icon: topicIcon,
    href: "/ustawy?temat=kultura-i-sport",
  },
  {
    topic: "Ochrona zdrowia psychicznego dzieci i młodzieży",
    billsCount: null,
    icon: topicIcon,
    href: "/ustawy?temat=zdrowie-psychiczne",
  },
];

const meta = {
  title: "Bills/BillTopicTile",
  component: BillTopicTile,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          'Topic tile on the bills page: icon, topic name and the number of bills with Polish plural forms. The whole tile is one link. `billsCount: null` hides the count, `0` shows "0 ustaw". The grid belongs to the page. Stories use one placeholder icon until the AdditionalIcons set exists; the parent passes a symbol without padding, the tile sizes it to 20 px.',
      },
    },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: TOPICS[0],
  argTypes: {
    icon: { control: false },
  },
} satisfies Meta<typeof BillTopicTile>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="w-72">
      <BillTopicTile {...args} />
    </div>
  ),
};

export const Plurals: Story = {
  render: (args) => (
    <div className="flex w-72 flex-col gap-4">
      {[1, 3, 5, 22, 0, null].map((billsCount) => (
        <BillTopicTile
          key={String(billsCount)}
          {...args}
          billsCount={billsCount}
        />
      ))}
    </div>
  ),
};

export const LongTopic: Story = {
  args: {
    topic: "Administracja publiczna i samorząd terytorialny",
    billsCount: 42,
  },
  render: (args) => (
    <div className="w-72">
      <BillTopicTile {...args} />
    </div>
  ),
};

export const Grid: Story = {
  render: () => (
    <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
      {TOPICS.map((topic) => (
        <li key={topic.href}>
          <BillTopicTile {...topic} />
        </li>
      ))}
    </ul>
  ),
};
