import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stat } from "./Stat";

const LABEL = "Uchwalone ustawy";
const VALUE = "412 zł";
const DESCRIPTION = "Opis";

const meta: Meta<typeof Stat> = {
  title: "Shared/Data Visualization/Stat",
  component: Stat,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
One key figure as a tile: its name, its value and, where useful, a small graphic: a fill bar, a position among all MPs or a six-step level. Presentational: the parent computes percent, position, median and level, formats the value (currency, grouping, percent) and passes text.

The Stat has no fixed width. It fills its column (3 or 4 per row on profile pages) and the graphics stretch with it.
`,
      },
    },
  },
  argTypes: {
    variant: {
      description:
        "default: a white tile with a label. tile: a dark tile with the value on top and a caption, no label.",
      control: "inline-radio",
      options: ["default", "tile"],
      table: {
        type: { summary: '"default" | "tile"' },
        defaultValue: { summary: '"default"' },
      },
    },
    value: {
      description:
        "The figure as text, already formatted by the parent. null: no data, shows brak danych.",
      control: "text",
      table: { type: { summary: "string | null" } },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Stat>;

const withWidth = (width: number): NonNullable<Story["decorators"]> => [
  (Story) => (
    <div style={{ width, maxWidth: "100%" }}>
      <Story />
    </div>
  ),
];

const POSITION_BAR = {
  type: "position",
  position: 40,
  medianPosition: 50,
  typicalRange: { from: 33, to: 66 },
} as const;

export const Plain: Story = {
  decorators: withWidth(378),
  args: { label: LABEL, value: VALUE },
};

export const WithDescription: Story = {
  decorators: withWidth(378),
  args: { label: LABEL, value: VALUE, description: DESCRIPTION },
};

export const Position: Story = {
  decorators: withWidth(378),
  args: {
    label: LABEL,
    value: VALUE,
    description: "Pozycja na tle innych posłów",
    bar: POSITION_BAR,
  },
};

export const Steps: Story = {
  decorators: withWidth(378),
  args: {
    label: LABEL,
    value: VALUE,
    description: DESCRIPTION,
    bar: { type: "steps", level: 4 },
  },
};

export const Fill: Story = {
  decorators: withWidth(378),
  args: {
    label: LABEL,
    value: VALUE,
    description: DESCRIPTION,
    bar: { type: "fill", percent: 80 },
  },
};

export const Tile: Story = {
  args: { variant: "tile", value: "412", caption: "ustaw uchwalonych" },
  decorators: withWidth(282),
};

export const NoData: Story = {
  decorators: withWidth(378),
  args: { label: LABEL, value: null, description: DESCRIPTION },
};

export const NoDataFill: Story = {
  decorators: withWidth(378),
  args: {
    label: LABEL,
    value: null,
    description: DESCRIPTION,
    bar: { type: "fill", percent: 80 },
  },
};

export const NoDataPosition: Story = {
  decorators: withWidth(378),
  args: {
    label: LABEL,
    value: null,
    description: "Pozycja na tle innych posłów",
    bar: POSITION_BAR,
  },
};

export const NoDataSteps: Story = {
  decorators: withWidth(378),
  args: {
    label: LABEL,
    value: null,
    description: DESCRIPTION,
    bar: { type: "steps", level: 4 },
  },
};

export const NoDataTile: Story = {
  args: { variant: "tile", value: null, caption: "ustaw uchwalonych" },
  decorators: withWidth(282),
};

export const LongValue: Story = {
  decorators: withWidth(378),
  args: {
    label: "Łączna wartość wszystkich zobowiązań i świadczeń w kadencji",
    value: "1 234 567 890 123 zł",
    description:
      "Opis, który jest bardzo długi i musi się zawinąć do kolejnych linii.",
    bar: { type: "fill", percent: 80 },
  },
};

export const Row: Story = {
  render: () => (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <Stat label={LABEL} value={VALUE} description={DESCRIPTION} />
      <Stat
        label="Obecność"
        value="98%"
        description={DESCRIPTION}
        bar={{ type: "fill", percent: 98 }}
      />
      <Stat
        label="Interpelacje"
        value="85"
        description="Pozycja na tle innych posłów"
        bar={POSITION_BAR}
      />
    </div>
  ),
};
