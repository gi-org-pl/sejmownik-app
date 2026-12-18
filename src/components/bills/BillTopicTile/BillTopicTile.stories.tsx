import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import documentIcon from "@/assets/icons/document.svg";
import flagIcon from "@/assets/icons/flag.svg";
import speechIcon from "@/assets/icons/speech.svg";
import usersIcon from "@/assets/icons/users.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { BillTopicTile } from "./BillTopicTile";
import type { BillTopicTileProps } from "./BillTopicTile.types";

const topicIcon = (iconUrl: string) => (
  <span
    className={`${ICON_MASK_CLASS_NAME} mask-contain forced-colors:bg-[color:LinkText]`}
    style={getIconMaskStyle(iconUrl)}
  />
);

const TOPICS: BillTopicTileProps[] = [
  {
    topic: "Podatki i finanse",
    billsCount: 128,
    icon: topicIcon(documentIcon),
    href: "/ustawy?temat=podatki-i-finanse",
  },
  {
    topic: "Zdrowie",
    billsCount: 64,
    icon: topicIcon(usersIcon),
    href: "/ustawy?temat=zdrowie",
  },
  {
    topic: "Edukacja i nauka",
    billsCount: 37,
    icon: topicIcon(speechIcon),
    href: "/ustawy?temat=edukacja-i-nauka",
  },
  {
    topic: "Obronność",
    billsCount: 21,
    icon: topicIcon(flagIcon),
    href: "/ustawy?temat=obronnosc",
  },
  {
    topic: "Rolnictwo",
    billsCount: 1,
    icon: topicIcon(documentIcon),
    href: "/ustawy?temat=rolnictwo",
  },
  {
    topic: "Kultura",
    billsCount: 0,
    icon: topicIcon(speechIcon),
    href: "/ustawy?temat=kultura",
  },
  {
    topic: "Sport",
    billsCount: null,
    icon: topicIcon(flagIcon),
    href: "/ustawy?temat=sport",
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
          'Topic tile on the bills page: icon, topic name and the number of bills with Polish plural forms. The whole tile is one link. `billsCount: null` hides the count, `0` shows "0 ustaw". The grid belongs to the page. Story icons are placeholders until the AdditionalIcons set exists.',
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
    <ul className="m-0 grid list-none grid-cols-4 gap-4 p-0">
      {TOPICS.map((topic) => (
        <li key={topic.href}>
          <BillTopicTile {...topic} />
        </li>
      ))}
    </ul>
  ),
};
