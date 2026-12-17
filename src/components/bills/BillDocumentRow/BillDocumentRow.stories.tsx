import type { Meta, StoryObj } from "@storybook/react-vite";
import { BillDocumentRow } from "./BillDocumentRow";
import type { BillDocumentRowProps } from "./BillDocumentRow.types";

const sejmPrint = (printNumber: string) =>
  `https://www.sejm.gov.pl/Sejm10.nsf/druk.xsp?nr=${printNumber}`;

const PRINTS: BillDocumentRowProps[] = [
  {
    printNumber: "2644",
    description:
      "Rządowy projekt ustawy o zabezpieczeniu socjalnym osób wykonujących zawód artystyczny",
    date: "3 cze 2026",
    href: sejmPrint("2644"),
  },
  {
    printNumber: "3082",
    description: "Sprawozdanie Komisji Polityki Społecznej i Rodziny",
    date: "15 wrz 2026",
    href: sejmPrint("3082"),
  },
  {
    printNumber: "3082-A",
    description:
      "Dodatkowe sprawozdanie komisji o poprawkach zgłoszonych w drugim czytaniu",
    date: "8 paź 2026",
    href: sejmPrint("3082-A"),
  },
];

const ListWrapper = ({ prints }: { prints: BillDocumentRowProps[] }) => (
  <ul className="m-0 flex list-none flex-col rounded-3xl border border-gi-dark-ash bg-white px-6 py-2 *:not-last:border-b *:not-last:border-gi-dark-ash">
    {prints.map((print) => (
      <BillDocumentRow key={print.printNumber} {...print} />
    ))}
  </ul>
);

const meta = {
  title: "Bills/BillDocumentRow",
  component: BillDocumentRow,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "One Sejm print of a bill: number, description and date, the whole row one link to the print on sejm.gov.pl (new tab). The dividers belong to the list wrapper, not to the row.",
      },
    },
  },
  args: { ...PRINTS[0], as: "div" },
  argTypes: {
    as: { control: "inline-radio", options: ["li", "div"] },
  },
} satisfies Meta<typeof BillDocumentRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Mobile: Story = {
  globals: { viewport: { value: "mobile1" } },
};

export const One: Story = {
  render: () => <ListWrapper prints={PRINTS.slice(0, 1)} />,
};

export const Many: Story = {
  render: () => <ListWrapper prints={PRINTS} />,
};

export const MissingData: Story = {
  render: () => (
    <ListWrapper
      prints={[
        { ...PRINTS[0], description: null },
        { ...PRINTS[1], date: null },
        { ...PRINTS[2], description: null, date: null },
      ]}
    />
  ),
};
