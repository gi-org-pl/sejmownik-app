import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stat } from "./Stat";
import type { StatGraphic } from "./Stat.types";

const LABEL = "Udział w głosowaniach";
const VALUE = "97,8%";
const DESCRIPTION = "4 812 z 4 920 głosowań";

const POSITION: StatGraphic = {
  type: "position",
  position: 40,
  medianPosition: 50,
  typicalRange: { from: 33, to: 66 },
  tooltip: "85 interpelacji, mediana 120",
};

const FILL: StatGraphic = {
  type: "fill",
  percent: 80,
  tooltip: "80% posiedzeń",
};

const STEPS: StatGraphic = {
  type: "steps",
  level: 4,
  tooltips: [
    "2019: 91,2% głosowań",
    "2020: 93,4% głosowań",
    "2021: 94,0% głosowań",
    "2022: 95,3% głosowań",
    "2023: 95,8% głosowań",
    "2024: 96,1% głosowań",
  ],
};

const meta: Meta<typeof Stat> = {
  title: "Shared/Data Visualization/Stat",
  component: Stat,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
One key figure as a card: its name, its value and, where useful, a small graphic: a fill bar (StatFill), a position among all MPs (StatScale) or six rising steps. A graphic with a tooltip opens it on hover, focus and tap. Presentational: the parent computes percent, position, median and level, formats the value and passes text.

The Stat has no fixed width. It fills its column and the graphics stretch with it.
`,
      },
    },
  },
  argTypes: {
    variant: {
      description:
        "default: a card with a label. tile: value on top and a caption, no label.",
      control: "inline-radio",
      options: ["default", "tile"],
      table: {
        type: { summary: '"default" | "tile"' },
        defaultValue: { summary: '"default"' },
      },
    },
    tone: {
      control: "inline-radio",
      options: ["light", "dark"],
      table: { defaultValue: { summary: '"light"' } },
    },
    value: {
      description:
        "The figure as text, already formatted by the parent. null: no data, shows brak danych.",
      control: "text",
      table: { type: { summary: "string | null" } },
    },
  },
  decorators: [
    (Story, { name }) =>
      name === "Row" ? (
        <Story />
      ) : (
        <div className="w-94.5 max-w-full">
          <Story />
        </div>
      ),
  ],
};

export default meta;
type Story = StoryObj<typeof Stat>;

export const Number: Story = {
  args: { label: LABEL, value: VALUE },
};

export const NumberDark: Story = {
  args: { label: LABEL, value: VALUE, tone: "dark" },
};

export const Description: Story = {
  args: { label: LABEL, value: VALUE, description: DESCRIPTION },
};

export const Position: Story = {
  args: { label: LABEL, value: VALUE, graphic: POSITION },
};

export const Fill: Story = {
  args: { label: LABEL, value: VALUE, graphic: FILL },
};

export const Steps: Story = {
  args: { label: LABEL, value: VALUE, graphic: STEPS },
};

export const Tile: Story = {
  args: { variant: "tile", value: VALUE, caption: DESCRIPTION },
};

export const TileNoCaption: Story = {
  args: { variant: "tile", value: VALUE },
};

export const TileDark: Story = {
  args: { variant: "tile", value: VALUE, caption: DESCRIPTION, tone: "dark" },
};

export const Loading: Story = {
  args: { label: LABEL, value: VALUE, loading: true },
};

export const LoadingDark: Story = {
  args: { label: LABEL, value: VALUE, tone: "dark", loading: true },
};

export const NoData: Story = {
  args: { label: LABEL, value: null },
};

export const NoDataPosition: Story = {
  args: { label: LABEL, value: null, graphic: POSITION },
};

export const NoDataFill: Story = {
  args: { label: LABEL, value: null, graphic: FILL },
};

export const NoDataSteps: Story = {
  args: { label: LABEL, value: null, graphic: STEPS },
};

export const NoDataTile: Story = {
  args: { variant: "tile", value: null, caption: DESCRIPTION },
};

export const LongValue: Story = {
  args: {
    label: "Łączna wartość wszystkich zobowiązań i świadczeń w kadencji",
    value: "1 234 567 890 123 zł",
    description:
      "Opis, który jest bardzo długi i musi się zawinąć do kolejnych linii.",
    graphic: FILL,
  },
};

export const Row: Story = {
  render: () => (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Stat label={LABEL} value={VALUE} description={DESCRIPTION} />
      <Stat label="Obecność" value="80%" graphic={FILL} />
      <Stat label="Interpelacje" value="85" graphic={POSITION} />
      <Stat label={LABEL} value={VALUE} graphic={STEPS} />
    </div>
  ),
};
