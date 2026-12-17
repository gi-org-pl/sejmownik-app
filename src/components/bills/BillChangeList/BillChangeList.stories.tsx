import type { Meta, StoryObj } from "@storybook/react-vite";
import { BillChangeList } from "./BillChangeList";

const PARAGRAPHS = [
  "Artyści zawodowi o niskich dochodach dostaną z budżetu państwa dopłatę do składek na ubezpieczenia emerytalne, rentowe, chorobowe i wypadkowe.",
  "Żeby z niej skorzystać, trzeba będzie mieć status artysty zawodowego, potwierdzany przez Polską Izbę Artystów. Dopłata ma pokrywać różnicę między składką a 20% przeciętnego wynagrodzenia, a jej wysokość zależy od dochodu z ostatnich trzech lat.",
];

const AUDIENCES = [
  { label: "Artyści zawodowi", count: 60_000 },
  { label: "Twórcy ludowi" },
  { label: "Instytucje kultury" },
  { label: "Zakład Ubezpieczeń Społecznych" },
];

const meta = {
  title: "Bills/BillChangeList",
  component: BillChangeList,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          'Body of the bill\'s "Co się zmieni" section: the AI summary paragraphs, the "Kogo dotyczy" tags and the AI note. The section heading stays outside. Without paragraphs it renders nothing. Use the viewport toolbar for the mobile layout (tags wrap).',
      },
    },
  },
  args: { paragraphs: PARAGRAPHS, audiences: AUDIENCES },
  decorators: [
    (Story) => (
      <div className="w-196 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BillChangeList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const OneParagraph: Story = {
  args: { paragraphs: PARAGRAPHS.slice(0, 1) },
};

export const NoAudiences: Story = {
  args: { audiences: [] },
};

export const NoAiNote: Story = {
  args: { showAiNote: false },
};

export const HeadingLevel4: Story = {
  args: { headingLevel: 4 },
};
