import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { AuthorshipType } from "@/components/bills/AuthorshipType/AuthorshipType";
import { AppearanceKindIcon } from "../AppearanceKindIcon/AppearanceKindIcon";
import { InterpellationStatusIcon } from "../InterpellationStatusIcon/InterpellationStatusIcon";
import { RowAside } from "../RowAside/RowAside";
import { SplitBarLegend } from "../SplitBarLegend/SplitBarLegend";
import type { SplitBarLegendItem } from "../SplitBarLegend/SplitBarLegend.types";
import { VoteIcon } from "../VoteIcon/VoteIcon";
import { VoteSplitBar } from "../VoteSplitBar/VoteSplitBar";
import { RowBase } from "./RowBase";
import type { RowBaseProps } from "./RowBase.types";

const TITLE =
  "Głosowanie nad całością projektu ustawy o zmianie ustawy o refundacji leków, środków spożywczych specjalnego przeznaczenia żywieniowego oraz wyrobów medycznych";
const DESCRIPTION =
  "Projekt skraca czas oczekiwania na decyzję o refundacji leków z 180 do 90 dni i nakłada na NFZ obowiązek publikowania list oczekujących co miesiąc.";
const TAGS = ["8 paź 2026", "Posiedzenie 66", "Nr 104"];
const DATE = { day: "12 wrz", caption: "2026" };
const BILL_SUBMITTER = "Komisja Polityki Społecznej i Rodziny";

const LEGEND_ITEMS: SplitBarLegendItem[] = [
  { id: "yes", count: "241", label: "za", tone: "positive" },
  { id: "no", count: "188", label: "przeciw", tone: "negative" },
  { id: "abstain", count: "12", label: "wstrzymało się", tone: "caution" },
  { id: "absent", count: "19", label: "nie głosowało", tone: "neutral" },
];

const VotingEnd = () => (
  <div className="flex w-full flex-col gap-2 md:w-120">
    <VoteSplitBar
      forCount={241}
      againstCount={188}
      abstainCount={12}
      absentCount={19}
      result="for"
      fill="partial"
      aria-label="Za: 241, Przeciw: 188, Wstrzymało się: 12, Nie głosowało: 19"
    />
    <SplitBarLegend items={LEGEND_ITEMS} variant="markers" />
  </div>
);

const END_BY_KIND: Record<string, ReactNode> = {
  status: <RowAside variant="icon" icon={<VoteIcon vote="yes" />} text="Za" />,
  value: (
    <RowAside
      variant="twoLines"
      text="Sejm rozpatrzył poprawki Senatu"
      note="5 gru 2026"
    />
  ),
  voting: <VotingEnd />,
  none: undefined,
};

const meta: Meta<typeof RowBase> = {
  title: "Shared/Rows/RowBase",
  component: RowBase,
  parameters: {
    docs: {
      description: {
        component: `
One list row for every list in Sejmownik (Figma \`ListRow\`). Layout only: an optional date column on the left (\`date\`), the title in a \`large\` or \`small\` size, a \`description\` (large only), tags rendered as \`PillTab\` with an optional element before them (\`tagsStart\`, e.g. \`AuthorshipType\`), and \`end\` on the right: \`RowAside\` (status or value, 180 px) or a voting bar (480 px, given by its wrapper). With \`href\` the whole row is a link named by the title: the title underlines on hover and the row gets the focus outline. Only \`tagsStart\` sits above the link, so a button there stays clickable; \`end\` is part of the click target. There are no per-type row components: see \`Examples\` for every row type.

Below \`md\` the date goes above the title and \`end\` under the tags; use the viewport toolbar to check it.
`,
      },
    },
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    size: { control: "inline-radio", options: ["large", "small"] },
    as: { control: "inline-radio", options: ["li", "div"] },
    end: {
      control: "select",
      options: Object.keys(END_BY_KIND),
      mapping: END_BY_KIND,
    },
    href: { control: "text" },
    date: { control: "object" },
    description: { control: "text" },
    tagsStart: {
      control: "select",
      options: ["none", "authorship"],
      mapping: {
        none: undefined,
        authorship: <AuthorshipType submitter={BILL_SUBMITTER} />,
      },
    },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  render: (args) => (
    <ul className="m-0 list-none p-0">
      <RowBase {...args} />
    </ul>
  ),
  args: {
    title: TITLE,
    tags: TAGS,
  },
};

export default meta;
type Story = StoryObj<typeof RowBase>;

const large = (end: string, withDate = false): Story => ({
  args: {
    size: "large",
    description: DESCRIPTION,
    end: END_BY_KIND[end],
    date: withDate ? DATE : undefined,
  },
});

const small = (end: string, withDate = false): Story => ({
  args: {
    size: "small",
    end: END_BY_KIND[end],
    date: withDate ? DATE : undefined,
  },
});

export const LargeStatus = large("status");
export const LargeValue = large("value");
export const LargeVoting = large("voting");
export const SmallStatus = small("status");
export const SmallValue = small("value");
export const SmallVoting = small("voting");
export const WithDateLargeStatus = large("status", true);
export const WithDateLargeValue = large("value", true);
export const WithDateLargeVoting = large("voting", true);
export const WithDateSmallStatus = small("status", true);
export const WithDateSmallValue = small("value", true);
export const WithDateSmallVoting = small("voting", true);

export const WithAuthorship: Story = {
  args: {
    size: "small",
    tags: [],
    tagsStart: <AuthorshipType submitter={BILL_SUBMITTER} />,
    end: END_BY_KIND.value,
  },
};

export const NoTags: Story = {
  args: { tags: [], end: END_BY_KIND.status },
};

export const NoEnd: Story = {
  args: { description: DESCRIPTION },
};

export const LongTitle: Story = {
  args: {
    title: `${TITLE} ${TITLE}`,
    description: `${DESCRIPTION} ${DESCRIPTION} ${DESCRIPTION}`,
    end: END_BY_KIND.value,
  },
};

export const Link: Story = {
  args: { href: "/glosowania/104", end: END_BY_KIND.status },
};

const EXAMPLES: { name: string; props: RowBaseProps }[] = [
  {
    name: "MP's vote",
    props: {
      title:
        "Głosowanie proceduralne dotyczące projektu uchwały z druku nr 3356 (regulamin Sejmu): wniosek o skrócenie terminu w sprawie projektu uchwały z druku nr 3356",
      tags: ["8 paź 2026", "Posiedzenie 66", "Nr 104"],
      end: <RowAside variant="icon" icon={<VoteIcon vote="yes" />} text="Za" />,
    },
  },
  {
    name: "Voting",
    props: {
      title: "Całość projektu",
      tags: ["8 paź 2026", "Posiedzenie 66", "Nr 123", "14:12"],
      end: <VotingEnd />,
    },
  },
  {
    name: "Speech",
    props: {
      title: "Zmiany w świadczeniach opieki zdrowotnej",
      description:
        "Tu pojawią się dwa pierwsze zdania tego wystąpienia, przepisane ze stenogramu Sejmu bez skrótów i redakcji. Gdy są dłuższe niż dwie linijki, tekst kończy się wielokropkiem, a całą wypowiedź można przeczytać po otwarciu wystąpienia.",
      tags: ["12 wrz 2026", "Posiedzenie 64", "7 min", "Zdrowie"],
      end: (
        <RowAside
          variant="icon"
          icon={<AppearanceKindIcon kind="debate" />}
          text="Debata"
        />
      ),
    },
  },
  {
    name: "Interpellation",
    props: {
      title:
        "Interpelacja nr 1234 w sprawie dostępności leków onkologicznych dla dzieci",
      tags: ["3 paź 2026", "Minister Zdrowia"],
      end: (
        <RowAside
          variant="icon"
          icon={<InterpellationStatusIcon status="overdue" />}
          text="Po terminie o 29 dni"
        />
      ),
    },
  },
  {
    name: "Committee sitting",
    props: {
      title: "Rozpatrzenie rządowego projektu ustawy o zmianie Kodeksu karnego",
      date: { day: "12 wrz", caption: "2026" },
      tags: ["Komisja Sprawiedliwości i Praw Człowieka", "Posiedzenie nr 14"],
      end: (
        <RowAside variant="icon" icon={<VoteIcon vote="yes" />} text="Obecna" />
      ),
    },
  },
  {
    name: "Committee bill",
    props: {
      title: "Rządowy projekt ustawy o zmianie Kodeksu karnego",
      tags: ["12 wrz 2026", "Komisja Sprawiedliwości i Praw Człowieka"],
      end: (
        <RowAside
          variant="twoLines"
          text="Uchwalona przez Sejm"
          note="sprawozdawczyni"
        />
      ),
    },
  },
  {
    name: "Bill",
    props: {
      size: "small",
      title:
        "Ustawa o zmianie ustawy o finansowym wsparciu tworzenia lokali mieszkalnych na wynajem, mieszkań chronionych, noclegowni, schronisk dla bezdomnych, ogrzewalni i tymczasowych pomieszczeń oraz niektórych innych ustaw",
      tagsStart: <AuthorshipType submitter={BILL_SUBMITTER} />,
      end: END_BY_KIND.value,
    },
  },
  {
    name: "Bill, plain language",
    props: {
      title:
        "Gminy dostaną więcej pieniędzy na budowę mieszkań socjalnych i chronionych, a właściciele domów jednorodzinnych łatwiej dostaną dopłatę do ocieplenia budynku",
      description:
        "Ustawa o zmianie ustawy o finansowym wsparciu tworzenia lokali mieszkalnych na wynajem, mieszkań chronionych, noclegowni, schronisk dla bezdomnych, ogrzewalni i tymczasowych pomieszczeń oraz niektórych innych ustaw",
      tagsStart: <AuthorshipType submitter={BILL_SUBMITTER} />,
      end: END_BY_KIND.value,
    },
  },
  {
    name: "Bill in a list by day",
    props: {
      size: "small",
      title:
        "Ustawa o zmianie ustawy o finansowym wsparciu tworzenia lokali mieszkalnych na wynajem, mieszkań chronionych, noclegowni, schronisk dla bezdomnych",
      date: { day: "17 gru", caption: "czwartek" },
      tagsStart: <AuthorshipType submitter={BILL_SUBMITTER} />,
      end: END_BY_KIND.value,
    },
  },
  {
    name: "MP's expense",
    props: {
      size: "small",
      title: "Wynagrodzenia pracowników biura",
      end: <RowAside variant="twoLines" text="11 600 zł" note="miesięcznie" />,
    },
  },
];

export const Examples: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Every row type from the old Figma row components (MPVotingRow, VotingRow, SpeechRow v2, InterpellationRow, CommitteeMeetingRow, CommitteeBillRow, BillCard v2, InfoRow), built from `RowBase` in a list panel. Sample content.",
      },
    },
  },
  render: () => (
    <ul className="m-0 list-none rounded-3xl border border-gi-dark-ash bg-white px-6 py-2">
      {EXAMPLES.map(({ name, props }) => (
        <RowBase key={name} {...props} />
      ))}
    </ul>
  ),
};
