import type { Meta, StoryObj } from "@storybook/react-vite";
import { TIMELINE_STATES } from "../TimelineMarker/TimelineMarker.constants";
import { TimelineEvent } from "./TimelineEvent";

const meta = {
  title: "Shared/TimelineEvent",
  component: TimelineEvent,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <ol>
        <Story />
      </ol>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          "One event in a bill's history: date, TimelineMarker, title and an optional description, joined to the next event by a line that grows with the content. From `md` the date has its own column on the left; below `md` it stands above the title (switch the viewport in the toolbar). A vote can show its result as a VoteSplitBar with a legend. The page composes events in an `ol`; the stories render inside one.",
      },
    },
  },
  argTypes: {
    state: { control: "inline-radio", options: TIMELINE_STATES },
    as: { control: "inline-radio", options: ["li", "div"] },
  },
  args: {
    date: "2026-07-14",
    title: "I czytanie w komisji",
    description: "Posłowie omówili projekt i zgłosili 6 poprawek.",
    state: "done",
    hasNext: true,
  },
} satisfies Meta<typeof TimelineEvent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Regular: Story = {};

export const Current: Story = {
  args: {
    date: "2026-10-09",
    title: "Ustawa trafiła do Senatu",
    description: "Senat ma 30 dni na stanowisko.",
    state: "current",
  },
};

export const Future: Story = {
  args: {
    date: "2026-11-07",
    isDeadline: true,
    title: "Stanowisko Senatu",
    description: "Senat przyjmie ustawę, wprowadzi poprawki albo ją odrzuci.",
    state: "pending",
    hasNext: false,
  },
};

export const Rejected: Story = {
  args: {
    date: "2026-10-08",
    title: "Wniosek o odrzucenie w I czytaniu",
    description: "Sejm odrzucił wniosek o odrzucenie projektu.",
    state: "rejected",
  },
};

export const VotedFor: Story = {
  args: {
    date: "2026-10-08",
    title: "III czytanie: głosowanie nad całością",
    description:
      "Sejm uchwalił ustawę. Za: 232, przeciw: 197, wstrzymało się: 4.",
    state: "votedFor",
  },
};

export const VotedForWithResult: Story = {
  args: {
    ...VotedFor.args,
    description: "Sejm uchwalił ustawę.",
    votes: {
      forCount: 232,
      againstCount: 197,
      abstainCount: 4,
      absentCount: 27,
    },
  },
};

export const NoDate: Story = { args: { date: null } };

export const NoDescription: Story = { args: { description: undefined } };

export const LongDescription: Story = {
  args: {
    description:
      "Kluby zgłosiły 9 poprawek dotyczących terminów wejścia w życie, finansowania z budżetu państwa i obowiązków samorządów, a projekt wrócił do Komisji Polityki Społecznej i Rodziny, która ma przygotować dodatkowe sprawozdanie przed głosowaniem.",
  },
};

export const List: Story = {
  render: () => (
    <>
      <TimelineEvent
        date="2026-06-03"
        title="Projekt wpłynął do Sejmu"
        description="Rządowy projekt, druk nr 2644."
        state="done"
      />
      <TimelineEvent
        date="2026-10-07"
        title="II czytanie na posiedzeniu Sejmu"
        description="Kluby zgłosiły 9 poprawek, projekt wrócił do komisji."
        state="done"
      />
      <TimelineEvent
        date="2026-10-08"
        title="III czytanie: głosowanie nad całością"
        description="Sejm uchwalił ustawę."
        state="votedFor"
        votes={{
          forCount: 232,
          againstCount: 197,
          abstainCount: 4,
          absentCount: 27,
        }}
      />
      <TimelineEvent
        date="2026-10-09"
        title="Ustawa trafiła do Senatu"
        description="Senat ma 30 dni na stanowisko."
        state="current"
      />
      <TimelineEvent
        date="2026-11-07"
        isDeadline
        title="Stanowisko Senatu"
        description="Senat przyjmie ustawę, wprowadzi poprawki albo ją odrzuci."
        state="pending"
        hasNext={false}
      />
    </>
  ),
};
