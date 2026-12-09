import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppearanceKind } from "@/components/shared/AppearanceKind/AppearanceKind";
import { InterpellationStatus } from "@/components/shared/InterpellationStatus/InterpellationStatus";
import { PillTab } from "../PillTab/PillTab";
import { RowBase } from "./RowBase";
import type { RowBaseProps } from "./RowBase.types";

const SPEECH_TAGS = ["12.09.2026", "posiedzenie 64", "7 min"];
const INTERPELLATION_TITLE = "Interpelacja nr 1234 w sprawie dostępności leków";
const COMMITTEE = "Komisja Sprawiedliwości i Praw Człowieka";

const INTERPELLATION: RowBaseProps = {
  title: INTERPELLATION_TITLE,
  tags: ["Do: Ministra Zdrowia", "złożona 3.10.2026", "odpowiedź 12.10.2026"],
  end: <InterpellationStatus status="positive" label="Odpowiedź" />,
};

const SPEECH: RowBaseProps = {
  title: "Projekt ustawy o zmianie ustawy o podatku dochodowym",
  tags: SPEECH_TAGS,
  end: <AppearanceKind kind="debate" label="Debata" />,
};

const EXPENSE: RowBaseProps = {
  title: "Wynajem biura",
  tags: SPEECH_TAGS,
  value: "4 200 zł / mies.",
};

const CONTACT: RowBaseProps = {
  title: "Adres biura",
  value: "ul. Przykładowa 1, 00-001 Warszawa",
};

const MEMBERSHIP: RowBaseProps = {
  title: COMMITTEE,
  caption: "Zastępca przewodniczącego",
  value: "11 z 12 posiedzeń",
};

const meta: Meta<typeof RowBase> = {
  title: "Shared/RowBase",
  component: RowBase,
  parameters: {
    docs: {
      description: {
        component: `
Base of a list row: a title, an optional value, and either a row of tags or one caption (not both). \`end\` is a slot on the right for a status, a kind or a link. \`as\` chooses \`li\` (inside a list) or \`div\`.

`,
      },
    },
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    as: {
      control: "inline-radio",
      options: ["li", "div"],
    },
    end: {
      control: "select",
      options: ["none", "status", "speech", "bill"],
      mapping: {
        none: undefined,
        status: <InterpellationStatus status="positive" label="Odpowiedź" />,
        speech: <AppearanceKind kind="debate" label="Debata" />,
        bill: (
          <div className="flex flex-wrap gap-2">
            <PillTab label="Sprawozdawczyni" />
            <PillTab label="Uchwalona przez Sejm" variant="active" />
          </div>
        ),
      },
    },
  },
  decorators: [
    (Story, { args }) =>
      args.as === "div" ? (
        <Story />
      ) : (
        <ul className="m-0 list-none p-0">
          <Story />
        </ul>
      ),
  ],
  args: {
    title: "Tytuł wiersza",
    as: "div",
  },
};

export default meta;
type Story = StoryObj<typeof RowBase>;

export const Interpellation: Story = {
  args: INTERPELLATION,
};

export const InterpellationPending: Story = {
  args: {
    title: INTERPELLATION_TITLE,
    tags: ["Do: Ministra Zdrowia", "złożona 10.11.2026", "termin 1.12.2026"],
    end: <InterpellationStatus status="pending" label="Zostało 9 dni" />,
  },
};

export const Speech: Story = {
  args: SPEECH,
};

export const ValueOnly: Story = {
  args: { value: "Wartość" },
};

export const NoEnd: Story = {
  args: { tags: SPEECH_TAGS },
};

export const ZeroTags: Story = {
  args: { title: "Tytuł bez tagów", tags: [], value: "Wartość" },
};

export const OneTag: Story = {
  args: {
    title: "Tytuł z jednym tagiem",
    tags: ["12.09.2026"],
    value: "Wartość",
  },
};

export const ThreeTags: Story = {
  args: {
    title: "Tytuł z trzema tagami",
    tags: SPEECH_TAGS,
    value: "Wartość",
  },
};

export const LongTitle: Story = {
  args: {
    ...INTERPELLATION,
    title:
      "Interpelacja nr 1234 w sprawie dostępności leków onkologicznych i szczepionek refundowanych dla dzieci i osób starszych w województwach przygranicznych",
  },
};

export const LongValue: Story = {
  args: {
    title: "Godziny otwarcia biura",
    value:
      "poniedziałek i środa 9:00-17:00, wtorek i czwartek 11:00-19:00, piątek 9:00-14:00 po wcześniejszym umówieniu telefonicznym",
  },
};

export const LongBothSides: Story = {
  args: {
    title:
      "Interpelacja nr 1234 w sprawie dostępności leków onkologicznych i szczepionek refundowanych dla dzieci i osób starszych w województwach przygranicznych",
    value:
      "poniedziałek i środa 9:00-17:00, wtorek i czwartek 11:00-19:00, piątek 9:00-14:00 po wcześniejszym umówieniu telefonicznym",
  },
};

export const Caption: Story = {
  args: MEMBERSHIP,
};

export const LongCaption: Story = {
  args: {
    title: COMMITTEE,
    caption:
      "Zastępca przewodniczącego komisji i członek podkomisji do spraw nowelizacji Kodeksu karnego oraz procedury karnej",
  },
};

export const BillInCommittee: Story = {
  args: {
    title: "Projekt ustawy o zmianie Kodeksu karnego",
    tags: ["Druk nr 1190", COMMITTEE],
    end: (
      <div className="flex flex-wrap gap-2">
        <PillTab label="Sprawozdawczyni" variant="inactive" />
        <PillTab label="Uchwalona przez Sejm" variant="active" />
      </div>
    ),
  },
};

export const List: Story = {
  render: () => (
    <ul className="m-0 list-none divide-y divide-gi-light-gray-dark p-0">
      <RowBase {...INTERPELLATION} />
      <RowBase {...SPEECH} />
      <RowBase {...EXPENSE} />
      <RowBase {...CONTACT} />
      <RowBase {...MEMBERSHIP} />
    </ul>
  ),
};
