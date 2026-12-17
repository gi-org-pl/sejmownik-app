import type { Meta, StoryObj } from "@storybook/react-vite";
import { ReportRow } from "./ReportRow";
import type { ReportRowProps } from "./ReportRow.types";

const pdf = (year: number) =>
  `https://www.sejm.gov.pl/Sejm10.nsf/oswiadczenia/${year}.pdf`;

const ROWS: ReportRowProps[] = [
  {
    year: 2025,
    amount: "1 240 000 zł",
    share: 100,
    change: { type: "increase", label: "+86 000 zł" },
    isLatest: true,
    documentUrl: pdf(2025),
  },
  {
    year: 2024,
    amount: "1 154 000 zł",
    share: 93,
    change: { type: "decrease", label: "−112 000 zł" },
    isLatest: false,
    documentUrl: pdf(2024),
  },
  {
    year: 2023,
    amount: null,
    share: null,
    change: null,
    isLatest: false,
    documentUrl: null,
  },
  {
    year: 2022,
    amount: "1 266 000 zł",
    share: 100,
    change: { type: "first" },
    isLatest: false,
    documentUrl: pdf(2022),
  },
];

const meta = {
  title: "Shared/ReportRow",
  component: ReportRow,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "One year of an MP's asset declarations: year, a bar against the highest amount in the list, the amount, the change from the year before and a link to the declaration PDF. Renders an `li`; dividers and the card frame belong to the list wrapper.",
      },
    },
  },
  decorators: [
    (Story) => (
      <ul className="m-0 p-0">
        <Story />
      </ul>
    ),
  ],
  args: ROWS[0],
} satisfies Meta<typeof ReportRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const IncreaseLatest: Story = {};

export const IncreaseEarlier: Story = {
  args: { isLatest: false, share: 93 },
};

export const DecreaseLatest: Story = {
  args: { change: { type: "decrease", label: "−112 000 zł" } },
};

export const DecreaseEarlier: Story = {
  args: {
    change: { type: "decrease", label: "−112 000 zł" },
    isLatest: false,
    share: 93,
  },
};

export const FirstLatest: Story = {
  args: { change: { type: "first" } },
};

export const NoData: Story = {
  args: { amount: null, share: null, change: null, isLatest: false },
};

export const NoDocument: Story = {
  args: { documentUrl: null },
};

export const List: Story = {
  decorators: [
    () => (
      <ul className="m-0 flex flex-col p-0 *:not-last:border-b *:not-last:border-gi-dark-ash">
        {ROWS.map((row) => (
          <ReportRow key={row.year} {...row} />
        ))}
      </ul>
    ),
  ],
};
