import type { Meta, StoryObj } from "@storybook/react-vite";
import { MpProfileTerms } from "./MpProfileTerms";
import {
  MP_PROFILE_TERMS_LABEL_POSITIONS,
  MP_PROFILE_TERMS_SIZES,
} from "./MpProfileTerms.constants";
import type { MpProfileTermsProps } from "./MpProfileTerms.types";

const THREE_TERMS: number[] = [6, 9, 10];

const EIGHT_TERMS: number[] = [3, 4, 5, 6, 7, 8, 9, 10];

const meta = {
  title: "Mps/MpProfileTerms",
  component: MpProfileTerms,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Sejm terms of an MP as overlapping circles; the current term is filled. Each circle is a list item named "IX kadencja" or "X kadencja, obecna". With many terms the row scrolls instead of wrapping or shrinking.
        `,
      },
    },
  },
  args: {
    terms: THREE_TERMS,
    currentTermNumber: 10,
    labelPosition: "top",
    size: "large",
  } satisfies MpProfileTermsProps,
  argTypes: {
    terms: {
      description:
        "Numbers of the terms the MP served in (Arabic, e.g. `9`), rendered in the given order as Roman numerals. Empty → no-data state.",
      table: { type: { summary: "number[]" } },
    },
    currentTermNumber: {
      description:
        "Number of the current Sejm term. A term with this number is filled; when none matches, all read as past.",
      control: "number",
    },
    labelPosition: {
      description:
        '`"top"` label above the circles, `"start"` label to the left, `"responsive"` top on mobile and start from `md`.',
      control: "select",
      options: MP_PROFILE_TERMS_LABEL_POSITIONS,
      table: {
        type: { summary: '"top" | "start" | "responsive"' },
        defaultValue: { summary: '"responsive"' },
      },
    },
    size: {
      description:
        '`"large"` 40 px circles, `"small"` 32 px, `"responsive"` 40 px when they fit in the available width, shrinking towards 32 px when they do not (then the row scrolls).',
      control: "select",
      options: MP_PROFILE_TERMS_SIZES,
      table: {
        type: { summary: '"large" | "small" | "responsive"' },
        defaultValue: { summary: '"responsive"' },
      },
    },
  },
} satisfies Meta<typeof MpProfileTerms>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TopThreeLarge: Story = {};

export const TopEightLarge: Story = {
  args: { terms: EIGHT_TERMS },
};

export const TopThreeSmall: Story = {
  args: { size: "small" },
};

export const TopEightSmall: Story = {
  args: { terms: EIGHT_TERMS, size: "small" },
};

export const TopNoData: Story = {
  args: { terms: [] },
};

export const StartThree: Story = {
  args: { labelPosition: "start" },
};

export const StartEight: Story = {
  args: { labelPosition: "start", terms: EIGHT_TERMS },
};

export const StartNoData: Story = {
  args: { labelPosition: "start", terms: [] },
};

export const Responsive: Story = {
  args: { labelPosition: "responsive", size: "responsive" },
  parameters: {
    docs: {
      description: {
        story:
          "Defaults: label above on mobile and to the left from `md`; circles are 40 px when they fit and shrink towards 32 px only when the space is too narrow.",
      },
    },
  },
};

export const ResponsiveTen: Story = {
  args: {
    labelPosition: "responsive",
    size: "responsive",
    terms: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Ten terms: 40 px while there is room; narrow the window to see them shrink.",
      },
    },
  },
};

export const ResponsiveNarrow: Story = {
  args: {
    labelPosition: "top",
    size: "responsive",
    terms: EIGHT_TERMS,
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          "Eight terms in 240 px: the circles shrink to fit without scrolling.",
      },
    },
  },
};
