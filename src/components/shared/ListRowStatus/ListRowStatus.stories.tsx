import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps, ReactNode } from "react";
import { AppearanceKindIcon } from "../AppearanceKindIcon/AppearanceKindIcon";
import { InterpellationStatusIcon } from "../InterpellationStatusIcon/InterpellationStatusIcon";
import { VoteIcon } from "../VoteIcon/VoteIcon";
import { ListRowStatus } from "./ListRowStatus";

type IconOption = { label: string; icon: ReactNode };

const ICON_GROUPS = {
  vote: {
    label: "Głos",
    icons: {
      yes: { label: "Za", icon: <VoteIcon vote="yes" /> },
      no: { label: "Przeciw", icon: <VoteIcon vote="no" /> },
      abstain: { label: "Wstrzymał się", icon: <VoteIcon vote="abstain" /> },
      absent: { label: "Nie głosował", icon: <VoteIcon vote="absent" /> },
    },
  },
  speechKind: {
    label: "Rodzaj wystąpienia",
    icons: {
      debate: { label: "Debata", icon: <AppearanceKindIcon kind="debate" /> },
      statement: {
        label: "Oświadczenie",
        icon: <AppearanceKindIcon kind="statement" />,
      },
      question: {
        label: "Pytanie",
        icon: <AppearanceKindIcon kind="question" />,
      },
      procedural: {
        label: "Sprawa formalna",
        icon: <AppearanceKindIcon kind="procedural" />,
      },
    },
  },
  attendance: {
    label: "Obecność",
    icons: {
      present: { label: "Obecna", icon: <VoteIcon vote="yes" /> },
      absent: { label: "Nieobecna", icon: <VoteIcon vote="no" /> },
    },
  },
  interpellationStatus: {
    label: "Status interpelacji",
    icons: {
      positive: {
        label: "Udzielona",
        icon: <InterpellationStatusIcon status="positive" />,
      },
      partial: {
        label: "Częściowa",
        icon: <InterpellationStatusIcon status="partial" />,
      },
      negative: {
        label: "Odmowa",
        icon: <InterpellationStatusIcon status="negative" />,
      },
      pending: {
        label: "Oczekuje",
        icon: <InterpellationStatusIcon status="pending" />,
      },
      overdue: {
        label: "Po terminie",
        icon: <InterpellationStatusIcon status="overdue" />,
      },
    },
  },
} satisfies Record<
  string,
  { label: string; icons: Record<string, IconOption> }
>;

type IconGroup = keyof typeof ICON_GROUPS;

type StoryIconArgs = {
  iconGroup?: IconGroup;
  voteIcon?: keyof typeof ICON_GROUPS.vote.icons;
  speechKindIcon?: keyof typeof ICON_GROUPS.speechKind.icons;
  attendanceIcon?: keyof typeof ICON_GROUPS.attendance.icons;
  interpellationStatusIcon?: keyof typeof ICON_GROUPS.interpellationStatus.icons;
};

type ListRowStatusStoryArgs = ComponentProps<typeof ListRowStatus> &
  StoryIconArgs;

const ICON_ARG_BY_GROUP = {
  vote: "voteIcon",
  speechKind: "speechKindIcon",
  attendance: "attendanceIcon",
  interpellationStatus: "interpellationStatusIcon",
} as const satisfies Record<IconGroup, keyof StoryIconArgs>;

const getIconControl = (group: IconGroup) => {
  const icons: Record<string, IconOption> = ICON_GROUPS[group].icons;

  return {
    control: {
      type: "select" as const,
      labels: Object.fromEntries(
        Object.entries(icons).map(([key, { label }]) => [key, label]),
      ),
    },
    options: Object.keys(icons),
    if: { arg: "iconGroup", eq: group },
  };
};

const getStoryIcon = (args: StoryIconArgs) => {
  const group = args.iconGroup ?? "vote";
  const icons: Record<string, IconOption> = ICON_GROUPS[group].icons;
  const key = args[ICON_ARG_BY_GROUP[group]] ?? Object.keys(icons)[0];

  return icons[key]?.icon;
};

const LONG_TEXT =
  "Sprawozdawczyni komisji nadzwyczajnej do spraw zmian w kodyfikacjach";

const meta: Meta<ListRowStatusStoryArgs> = {
  title: "Shared/Rows/ListRowStatus",
  component: ListRowStatus,
  parameters: {
    docs: {
      description: {
        component: `
Right-hand column of a list row, passed into \`ListRow\` \`end\`. Two variants, both in a fixed 180px column, left-aligned: \`icon\` (icon and text; status, vote, attendance, speech kind) and \`twoLines\` (bold value and a note; stage, role, amount, contact). \`note\` is optional; without it only the first line is shown. Empty or blank \`text\` renders "brak danych". The icon is decorative and hidden from assistive tech.

In the \`Icon\` story pick what the aside represents in \`iconGroup\`, then the icon of that group.
`,
      },
    },
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["icon", "twoLines"],
    },
    icon: { table: { disable: true } },
    iconGroup: {
      name: "iconGroup (story only)",
      control: {
        type: "select",
        labels: Object.fromEntries(
          Object.entries(ICON_GROUPS).map(([key, { label }]) => [key, label]),
        ),
      },
      options: Object.keys(ICON_GROUPS),
      if: { arg: "variant", eq: "icon" },
    },
    voteIcon: getIconControl("vote"),
    speechKindIcon: getIconControl("speechKind"),
    attendanceIcon: getIconControl("attendance"),
    interpellationStatusIcon: getIconControl("interpellationStatus"),
  },
  args: {
    iconGroup: "vote",
    voteIcon: "yes",
  },
  render: ({ variant, text, note, ...iconArgs }) =>
    variant === "icon" ? (
      <ListRowStatus
        variant="icon"
        icon={getStoryIcon(iconArgs)}
        text={text}
        note={note}
      />
    ) : (
      <ListRowStatus variant={variant} text={text} note={note} />
    ),
};

export default meta;
type Story = StoryObj<ListRowStatusStoryArgs>;

export const Icon: Story = {
  args: { variant: "icon", text: "Za" },
};

export const TwoLines: Story = {
  args: { variant: "twoLines", text: "Uchwalona przez Sejm" },
};

export const TwoLinesWithNote: Story = {
  args: { variant: "twoLines", text: "11 600 zł", note: "miesięcznie" },
};

export const Examples: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-2">
        <p className="m-0 text-sm text-gi-dark-gray">Głos (MPVotingRow)</p>
        <div className="flex flex-wrap gap-12">
          <ListRowStatus
            variant="icon"
            icon={<VoteIcon vote="yes" />}
            text="Za"
          />
          <ListRowStatus
            variant="icon"
            icon={<VoteIcon vote="no" />}
            text="Przeciw"
          />
          <ListRowStatus
            variant="icon"
            icon={<VoteIcon vote="abstain" />}
            text="Wstrzymał się"
          />
          <ListRowStatus
            variant="icon"
            icon={<VoteIcon vote="absent" />}
            text="Nie głosował"
          />
        </div>
      </section>
      <section className="flex flex-col gap-2">
        <p className="m-0 text-sm text-gi-dark-gray">
          Rodzaj wystąpienia (SpeechRow v2)
        </p>
        <div className="flex flex-wrap gap-12">
          <ListRowStatus
            variant="icon"
            icon={<AppearanceKindIcon kind="debate" />}
            text="Debata"
          />
          <ListRowStatus
            variant="icon"
            icon={<AppearanceKindIcon kind="statement" />}
            text="Oświadczenie"
          />
          <ListRowStatus
            variant="icon"
            icon={<AppearanceKindIcon kind="question" />}
            text="Pytanie"
          />
          <ListRowStatus
            variant="icon"
            icon={<AppearanceKindIcon kind="procedural" />}
            text="Sprawa formalna"
          />
        </div>
      </section>
      <section className="flex flex-col gap-2">
        <p className="m-0 text-sm text-gi-dark-gray">
          Obecność (CommitteeMeetingRow)
        </p>
        <div className="flex flex-wrap gap-12">
          <ListRowStatus
            variant="icon"
            icon={<VoteIcon vote="yes" />}
            text="Obecna"
          />
          <ListRowStatus
            variant="icon"
            icon={<VoteIcon vote="no" />}
            text="Nieobecna"
          />
        </div>
      </section>
      <section className="flex flex-col gap-2">
        <p className="m-0 text-sm text-gi-dark-gray">
          Status interpelacji (InterpellationRow)
        </p>
        <div className="flex flex-wrap gap-12">
          <ListRowStatus
            variant="icon"
            icon={<InterpellationStatusIcon status="positive" />}
            text="Odpowiedź udzielona"
          />
          <ListRowStatus
            variant="icon"
            icon={<InterpellationStatusIcon status="partial" />}
            text="Odpowiedź częściowa"
          />
          <ListRowStatus
            variant="icon"
            icon={<InterpellationStatusIcon status="negative" />}
            text="Odmowa odpowiedzi"
          />
          <ListRowStatus
            variant="icon"
            icon={<InterpellationStatusIcon status="pending" />}
            text="Zostało 9 dni"
          />
          <ListRowStatus
            variant="icon"
            icon={<InterpellationStatusIcon status="overdue" />}
            text="Po terminie o 29 dni"
          />
        </div>
      </section>
    </div>
  ),
};

export const LongText: Story = {
  render: () => (
    <div className="flex flex-wrap gap-12">
      <ListRowStatus
        variant="icon"
        icon={<AppearanceKindIcon kind="procedural" />}
        text={LONG_TEXT}
      />
      <ListRowStatus variant="twoLines" text={LONG_TEXT} note={LONG_TEXT} />
    </div>
  ),
};

export const EmptyText: Story = {
  args: { variant: "twoLines", text: "", note: "sprawozdawczyni" },
};
