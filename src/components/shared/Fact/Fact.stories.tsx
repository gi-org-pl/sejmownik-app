import type { Meta, StoryObj } from "@storybook/react-vite";
import { Fact } from "./Fact";

const POSITION_ARGS = {
  kind: "position",
  label: "Interpelacje",
  value: 0,
  position: 40,
  medianPosition: 50,
  typicalRange: { from: 33, to: 66 },
} as const;

const meta: Meta<typeof Fact> = {
  title: "Shared/Fact",
  component: Fact,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
One metric drawn as a bar with its value: a label, the value as text and a bar. Presentational: the parent decides the numbers and passes them already computed.

### Kinds

| \`kind\` | Shows | Use for |
| --- | --- | --- |
| \`"fill"\` | Fill from 0 to 100% | A share of a whole, e.g. voting attendance |
| \`"position"\` | The value (marker) against the median (tick) and the middle half of values (band), drawn by \`PositionBar\` | Counts compared across the Sejm, e.g. interpellations |

### Layouts

| \`layout\` | Where | Look |
| --- | --- | --- |
| \`"stacked"\` (default) | Profile header | Label and value in one row above the bar |
| \`"inline"\` | List card | Label, bar and value in one row |
| \`"barOnly"\` | Dense spots, big stat | Only the bar is visible. Label and value stay in the page for screen readers (\`sr-only\`) |

### Sizes

| \`size\` | Bar height | Marker | Median tick |
| --- | --- | --- | --- |
| \`"normal"\` (default) | 6px | 16px, border 2px | 2px wide |
| \`"big"\` | 12px | 22px, border 3px | 2px wide |

### Missing and odd data

- \`percent: null\` or \`value: null\` shows "brak danych". With \`fill\` the track stays empty, with \`position\` the marker is not drawn.
- \`0\` is a real value: an empty fill and "0%", or a marker at the start.
- Numbers outside 0-100 are clamped for drawing only. The text keeps the real value.
- A reversed \`typicalRange\` (\`from\` greater than \`to\`) is swapped.
- Without \`typicalRange\` there is no band.
- Long labels wrap when stacked and are truncated when inline. The full text stays in the page.

### Accessibility

The bars are \`aria-hidden\`. With \`position\`, a hidden text says whether the value is above, below or at the median.

### Types

\`\`\`ts
type FactLayout = "stacked" | "inline" | "barOnly";
type FactSize = "normal" | "big";

type FillFactProps = {
  kind: "fill";
  label: string;
  layout?: FactLayout;
  size?: FactSize;
  percent: number | null; // 0-100; null = no data
};

type PositionFactProps = {
  kind: "position";
  label: string;
  layout?: FactLayout;
  size?: FactSize;
 feature/fact-63
  value: number | null; // text of the value; null = no data
=======
  value: number | string | null; // number: formatted; string: as given; null = no data
 main
  position: number | null; // marker, 0-100; null = no marker
  medianPosition: number; // tick, 0-100
  typicalRange?: { from: number; to: number }; // band, 0-100
};
\`\`\`
`,
      },
    },
  },
  argTypes: {
    kind: {
      description:
        "What the bar shows: fill (a share of a whole) or position (a position against the median).",
      control: "inline-radio",
      options: ["fill", "position"],
      table: { type: { summary: '"fill" | "position"' } },
    },
    label: {
 feature/fact-63
      description: "Name of the metric. Comes from the parent, already translated.",

      description:
        "Name of the metric. Comes from the parent, already translated.",
 main
      control: "text",
      table: { type: { summary: "string" } },
    },
    layout: {
      description:
        "Where the label and the value sit: above the bar, in one row with it, or hidden (bar only).",
      control: "inline-radio",
      options: ["stacked", "inline", "barOnly"],
      table: {
        type: { summary: '"stacked" | "inline" | "barOnly"' },
        defaultValue: { summary: '"stacked"' },
      },
    },
    size: {
      description: "Size of the bar: normal (bar 6px) or big (bar 12px).",
      control: "inline-radio",
      options: ["normal", "big"],
      table: {
        type: { summary: '"normal" | "big"' },
        defaultValue: { summary: '"normal"' },
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 256, maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Fact>;

const inlineDecorator: NonNullable<Story["decorators"]> = [
  (Story) => (
    <div style={{ width: 270, maxWidth: "100%" }}>
      <Story />
    </div>
  ),
];

export const FillStacked: Story = {
  args: { kind: "fill", label: "Głosowania", percent: 98 },
};

export const FillInline: Story = {
  args: { kind: "fill", label: "Głosowania", percent: 98, layout: "inline" },
  decorators: inlineDecorator,
};

export const FillBarOnly: Story = {
  args: { kind: "fill", label: "Głosowania", percent: 98, layout: "barOnly" },
};

export const FillNoData: Story = {
  args: { kind: "fill", label: "Głosowania", percent: null },
};

export const PositionStacked: Story = {
  args: POSITION_ARGS,
};

export const PositionInline: Story = {
  args: { ...POSITION_ARGS, layout: "inline" },
  decorators: inlineDecorator,
};

export const PositionBarOnly: Story = {
  args: { ...POSITION_ARGS, layout: "barOnly" },
};

export const PositionHigh: Story = {
  args: { ...POSITION_ARGS, value: 117, position: 96 },
};

export const PositionNoData: Story = {
  args: { ...POSITION_ARGS, value: null, position: null },
};

export const FillBig: Story = {
  args: {
    kind: "fill",
    label: "Głosowania",
    percent: 80,
    layout: "barOnly",
    size: "big",
  },
};

export const PositionBig: Story = {
  args: { ...POSITION_ARGS, layout: "barOnly", size: "big" },
};

export const LongLabel: Story = {
  args: {
    kind: "fill",
    label: "Udział we wszystkich głosowaniach w bieżącej kadencji Sejmu",
    percent: 87,
  },
};
