import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SupportSlider } from "./SupportSlider";
import type {
  SupportSliderProps,
  SupportSliderTone,
} from "./SupportSlider.types";

const LogoStub = ({ letter }: { letter: string }) => (
  <span className="flex size-7 items-center justify-center rounded-full bg-gi-primary text-xs font-bold text-white">
    {letter}
  </span>
);

const meta: Meta<typeof SupportSlider> = {
  title: "Education/SupportSlider",
  component: SupportSlider,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
A slider for one party's support, or for the electoral threshold, in the "Jak liczą się mandaty" simulator. It shows a logo and a name on the left, the value on the right and a track with a filled part that ends at a round handle.

Controlled and presentational: the parent owns the value and the seat calculation, and the slider knows nothing about parties. Used only by the Zrozum simulator, so it lives in \`education/\`. Move it to \`shared/\` when a second domain needs it.

The track is white, as in Figma, so the stories put it on a light grey panel.

### Props

| Prop | Default | Notes |
| --- | --- | --- |
| \`label\` | none | Name of the slider. Empty: renders nothing and warns in dev |
| \`value\` | none | Percentage points, e.g. 31 or 4.9. \`null\` or not finite: no data |
| \`onChange\` | none | Gets the new value, snapped to \`step\` and kept in the scale |
| \`logo\` | none | Any small mark. Decorative. No logo: no gap or placeholder |
| \`tone\` | \`"teal"\` | Colour of the filled part and the handle outline |
| \`min\` | \`0\` | |
| \`max\` | \`100\` | |
| \`step\` | \`0.1\` | |

### Tones

| \`tone\` | Colour token |
| --- | --- |
| \`teal\` | \`gi-primary\` |
| \`azure\` | \`gi-blue\` |
| \`sky\` | \`sky-500\` (Tailwind) |
| \`grey\` | \`gi-gray\` |
| \`orange\` | \`gi-orange\` |
| \`red\` | \`gi-red\` (the threshold) |

### Controls

| Input | Result |
| --- | --- |
| Pointer drag or track click | The handle moves to that point, \`onChange\` is called |
| Arrow keys | One \`step\` |
| Page Up / Page Down | A tenth of the scale |
| Home / End | \`min\` / \`max\` |

### Missing and odd data

- \`value\` null or not finite: no handle, the head shows "brak danych" and the slider is not operable. It is never shown as 0.
- \`value\` outside \`min\`-\`max\`: the handle and the fill are clamped for drawing only, the shown value is the given one.
- \`max\` not above \`min\`: falls back to 0-100 and warns in dev. \`step\` not above 0: uses the default and warns in dev.
- A long label wraps in the head and the value stays visible.

### Accessibility

Built on a native \`input type="range"\`, so role, keyboard and touch come from the platform. The label is the accessible name, the logo is decorative, and the value is read in words ("31 procent"). \`min\`, \`max\` and \`step\` are exposed. The handle has a visible focus outline, so focus is not shown by colour alone.
`,
      },
    },
  },
  argTypes: {
    label: {
      description: "Name of the slider. Comes from the parent, translated.",
      control: "text",
      table: { type: { summary: "string" } },
    },
    value: {
      description:
        "Support in percentage points. null: no data, no handle, not operable.",
      control: { type: "number", step: 0.1 },
      table: { type: { summary: "number | null" } },
    },
    onChange: {
      description: "Called with the new value, snapped to step.",
      action: "changed",
      table: { type: { summary: "(value: number) => void" } },
    },
    logo: {
      description: "Any small decorative mark.",
      control: false,
      table: { type: { summary: "ReactNode" } },
    },
    tone: {
      description: "Colour of the filled part and the handle outline.",
      control: "select",
      options: ["teal", "azure", "sky", "grey", "orange", "red"],
      table: {
        type: { summary: "SupportSliderTone" },
        defaultValue: { summary: '"teal"' },
      },
    },
    min: {
      description: "Start of the scale.",
      control: "number",
      table: { type: { summary: "number" }, defaultValue: { summary: "0" } },
    },
    max: {
      description: "End of the scale.",
      control: "number",
      table: { type: { summary: "number" }, defaultValue: { summary: "100" } },
    },
    step: {
      description: "Size of one step.",
      control: "number",
      table: { type: { summary: "number" }, defaultValue: { summary: "0.1" } },
    },
  },
  args: {
    label: "Partia A",
    value: 31,
    logo: <LogoStub letter="A" />,
  },
  decorators: [
    (Story) => (
      <div className="w-83 max-w-full rounded-2xl bg-gi-ash p-4">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SupportSlider>;

export const Default: Story = {};

export const Azure: Story = {
  args: { tone: "azure", label: "Partia B", logo: <LogoStub letter="B" /> },
};

export const Sky: Story = {
  args: { tone: "sky", label: "Partia C", logo: <LogoStub letter="C" /> },
};

export const Grey: Story = {
  args: { tone: "grey", label: "Partia D", logo: <LogoStub letter="D" /> },
};

export const Orange: Story = {
  args: { tone: "orange", label: "Partia E", logo: <LogoStub letter="E" /> },
};

export const Threshold: Story = {
  args: {
    tone: "red",
    label: "Próg wyborczy",
    value: 5,
    logo: <LogoStub letter="X" />,
  },
};

export const NoLogo: Story = {
  args: { logo: undefined },
};

export const Decimal: Story = {
  args: { value: 4.9 },
};

export const AtMin: Story = {
  args: { value: 0 },
};

export const AtMax: Story = {
  args: { value: 100 },
};

export const NoData: Story = {
  args: { value: null },
};

export const LongLabel: Story = {
  args: {
    label: "Bardzo długa nazwa komitetu wyborczego koalicji obywatelskiej",
  },
  decorators: [
    (Story) => (
      <div className="w-56 max-w-full rounded-2xl bg-gi-ash p-4">
        <Story />
      </div>
    ),
  ],
};

const ControlledStory = (args: SupportSliderProps) => {
  const [value, setValue] = useState<number | null>(args.value);

  return <SupportSlider {...args} value={value} onChange={setValue} />;
};

export const Controlled: Story = {
  render: (args) => <ControlledStory {...args} />,
};

type GroupItem = {
  key: string;
  label: string;
  letter: string;
  tone: SupportSliderTone;
  value: number;
};

const GROUP_ITEMS: GroupItem[] = [
  {
    key: "threshold",
    label: "Próg wyborczy",
    letter: "X",
    tone: "red",
    value: 5,
  },
  { key: "a", label: "Partia A", letter: "A", tone: "teal", value: 31 },
  { key: "b", label: "Partia B", letter: "B", tone: "azure", value: 28 },
  { key: "c", label: "Partia C", letter: "C", tone: "sky", value: 14 },
  { key: "d", label: "Partia D", letter: "D", tone: "grey", value: 9 },
  { key: "e", label: "Partia E", letter: "E", tone: "orange", value: 7 },
  { key: "f", label: "Partia F", letter: "F", tone: "teal", value: 4.9 },
];

const GroupStory = () => {
  const [values, setValues] = useState(
    Object.fromEntries(GROUP_ITEMS.map((item) => [item.key, item.value])),
  );

  return (
    <div className="flex flex-col gap-5">
      {GROUP_ITEMS.map((item) => (
        <SupportSlider
          key={item.key}
          label={item.label}
          logo={<LogoStub letter={item.letter} />}
          tone={item.tone}
          value={values[item.key]}
          onChange={(next) =>
            setValues((previous) => ({ ...previous, [item.key]: next }))
          }
        />
      ))}
    </div>
  );
};

export const Group: Story = {
  render: () => <GroupStory />,
};
