import type { Meta, StoryObj } from "@storybook/react-vite";
import { MetricBar } from "./MetricBar";
import type { MedianMetricProps, PercentMetricProps } from "./MetricBar.types";
import { MetricBarGroup } from "./MetricBarGroup/MetricBarGroup";

const meta: Meta<typeof MetricBar> = {
  title: "Shared/Data Visualization/MetricBar",
  component: MetricBar,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
One labelled metric row for an MP: a label, a bar and the value as text.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description:
        '`"percent"`: fill bar. `"median"`: dot on a 0–`scaleMax` scale with the median tick and Q1–Q3 band.',
      control: "inline-radio",
      options: ["percent", "median"],
      table: { type: { summary: '"percent" | "median"' } },
    },
    label: {
      description: "Visible metric name, e.g. `Głosowania` or `Interpelacje`.",
      control: "text",
      table: { type: { summary: "string" } },
    },
    layout: {
      description:
        '`"inline"`: one row (MP card). `"stacked"`: label and value above the bar (profile header).',
      control: "inline-radio",
      options: ["inline", "stacked"],
      table: {
        type: { summary: '"inline" | "stacked"' },
        defaultValue: { summary: '"inline"' },
      },
    },
    percent: {
      description:
        "`percent` variant only. 0–100; values outside are clamped in the fill only. `null` = no data.",
      control: { type: "number" },
      if: { arg: "variant", eq: "percent" },
      table: { type: { summary: "number | null" } },
    },
    value: {
      description:
        "`median` variant only. The MP's value, drawn as the dot; clamped to `scaleMax` in the bar only. `null` = no data.",
      control: { type: "number" },
      if: { arg: "variant", eq: "median" },
      table: { type: { summary: "number | null" } },
    },
    median: {
      description: "`median` variant only. Sejm median, drawn as the tick.",
      control: { type: "number" },
      if: { arg: "variant", eq: "median" },
      table: { type: { summary: "number" } },
    },
    q1: {
      description:
        "`median` variant only. 25th percentile, start of the middle-half band.",
      control: { type: "number" },
      if: { arg: "variant", eq: "median" },
      table: { type: { summary: "number" } },
    },
    q3: {
      description:
        "`median` variant only. 75th percentile, end of the middle-half band.",
      control: { type: "number" },
      if: { arg: "variant", eq: "median" },
      table: { type: { summary: "number" } },
    },
    scaleMax: {
      description:
        "`median` variant only. End of the scale, e.g. the 95th percentile.",
      control: { type: "number" },
      if: { arg: "variant", eq: "median" },
      table: { type: { summary: "number" } },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[270px]">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MetricBar>;

// Flat args with both variants' fields, so the variant can be switched in the
// controls without losing data.
type PlaygroundArgs = Omit<PercentMetricProps, "variant"> &
  Omit<MedianMetricProps, "variant"> & { variant: "percent" | "median" };

export const Playground: StoryObj<PlaygroundArgs> = {
  name: "Playground (switch variant and layout)",
  args: {
    variant: "median",
    layout: "inline",
    label: "Interpelacje",
    percent: 98,
    value: 85,
    median: 30.5,
    q1: 12,
    q3: 62,
    scaleMax: 120,
  },
  render: ({ variant, percent, value, median, q1, q3, scaleMax, ...rest }) =>
    variant === "percent" ? (
      <MetricBar {...rest} variant="percent" percent={percent} />
    ) : (
      <MetricBar
        {...rest}
        variant="median"
        value={value}
        median={median}
        q1={q1}
        q3={q3}
        scaleMax={scaleMax}
      />
    ),
};

const participation = {
  variant: "percent",
  label: "Głosowania",
} as const;

// Example Sejm statistics: median 30.5, middle half (Q1–Q3) 12–62,
// scale end 120 (95th percentile).
const interpellations = {
  variant: "median",
  label: "Interpelacje",
  median: 30.5,
  q1: 12,
  q3: 62,
  scaleMax: 120,
} as const;

export const ParticipationHigh: Story = {
  name: "Percent · inline: Głosowania 98% (bar almost full)",
  args: { ...participation, percent: 98 },
};

export const ParticipationZero: Story = {
  name: "Percent · inline: Głosowania 0% (empty bar)",
  args: { ...participation, percent: 0 },
};

export const ParticipationNoData: Story = {
  name: "Percent · inline: Głosowania no data",
  args: { ...participation, percent: null },
};

export const InterpellationsNone: Story = {
  name: "Median · inline: Interpelacje 0 (dot at start)",
  args: { ...interpellations, value: 0 },
};

export const InterpellationsBelowMedian: Story = {
  name: "Median · inline: Interpelacje 12 (left of median)",
  args: { ...interpellations, value: 12 },
};

export const InterpellationsAtMedian: Story = {
  name: "Median · inline: Interpelacje 31 = median (dot on tick)",
  args: { ...interpellations, median: 31, value: 31 },
};

export const InterpellationsAboveMedian: Story = {
  name: "Median · inline: Interpelacje 85 (right of median)",
  args: { ...interpellations, value: 85 },
};

export const InterpellationsAboveScale: Story = {
  name: "Median · inline: Interpelacje 505 > scale end 120 (dot clamped)",
  args: { ...interpellations, value: 505 },
};

export const InterpellationsNoData: Story = {
  name: "Median · inline: Interpelacje no data (tick and band only)",
  args: { ...interpellations, value: null },
};

const stackedDecorator: Story["decorators"] = [
  (Story) => (
    <div className="w-64">
      <Story />
    </div>
  ),
];

export const StackedParticipationHigh: Story = {
  name: "Percent · stacked: Głosowania 98%",
  decorators: stackedDecorator,
  args: { ...participation, layout: "stacked", percent: 98 },
};

export const StackedParticipationNoData: Story = {
  name: "Percent · stacked: Głosowania no data",
  decorators: stackedDecorator,
  args: { ...participation, layout: "stacked", percent: null },
};

export const StackedInterpellationsInMiddleHalf: Story = {
  name: "Median · stacked: Interpelacje 45 (inside middle half)",
  decorators: stackedDecorator,
  args: { ...interpellations, layout: "stacked", value: 45 },
};

export const StackedInterpellationsAboveMiddleHalf: Story = {
  name: "Median · stacked: Interpelacje 85 (top 25%)",
  decorators: stackedDecorator,
  args: { ...interpellations, layout: "stacked", value: 85 },
};

export const StackedInterpellationsNone: Story = {
  name: "Median · stacked: Interpelacje 0 (bottom 25%)",
  decorators: stackedDecorator,
  args: { ...interpellations, layout: "stacked", value: 0 },
};

export const StackedInterpellationsNoData: Story = {
  name: "Median · stacked: Interpelacje no data",
  decorators: stackedDecorator,
  args: { ...interpellations, layout: "stacked", value: null },
};

export const LongLabel: Story = {
  name: "Percent · inline: long label wraps, keeps a gap to the bar",
  args: {
    ...participation,
    label: "Udział w głosowaniach na posiedzeniach",
    percent: 76,
  },
};

export const Group: StoryObj<typeof MetricBarGroup> = {
  name: "Group: rows share columns, bars have equal width",
  render: () => (
    <MetricBarGroup>
      <MetricBar {...participation} percent={98} />
      <MetricBar {...interpellations} label="Interpelacje" value={505} />
      <MetricBar {...participation} label="Obecność" percent={null} />
    </MetricBarGroup>
  ),
};
