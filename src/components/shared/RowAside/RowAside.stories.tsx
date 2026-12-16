import type { Meta, StoryObj } from "@storybook/react-vite";
import { APPEARANCE_KIND_ICON_BY_KIND } from "@/components/shared/AppearanceKind/AppearanceKind.constants";
import type { AppearanceKindName } from "@/components/shared/AppearanceKind/AppearanceKind.types";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { RowBase } from "../RowBase/RowBase";
import { VoteIcon } from "../VoteIcon/VoteIcon";
import { RowAside } from "./RowAside";

const KindIcon = ({ kind }: { kind: AppearanceKindName }) => (
  <span className="relative block size-6 rounded-full bg-gi-ash text-gi-light-primary">
    <span
      className={`${ICON_MASK_CLASS_NAME} absolute inset-0 forced-colors:bg-[color:CanvasText]`}
      style={getIconMaskStyle(APPEARANCE_KIND_ICON_BY_KIND[kind])}
    />
  </span>
);

const LONG_TEXT =
  "Sprawozdawczyni komisji nadzwyczajnej do spraw zmian w kodyfikacjach";

const meta: Meta<typeof RowAside> = {
  title: "Shared/RowAside",
  component: RowAside,
  parameters: {
    docs: {
      description: {
        component: `
Right-hand column of a list row, passed into \`RowBase\` \`end\`. Three variants: \`icon\` (icon and text in a fixed 180px column), \`twoLines\` (bold text and a note, fixed 180px, both wrap) and \`value\` (value and note, right-aligned, width follows the content). \`note\` is optional; without it only the first line is shown. Empty or blank \`text\` renders "brak danych". The icon is decorative and hidden from assistive tech.
`,
      },
    },
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["icon", "twoLines", "value"],
    },
    icon: {
      control: "select",
      options: ["yes", "no", "debate"],
      mapping: {
        yes: <VoteIcon vote="yes" />,
        no: <VoteIcon vote="no" />,
        debate: <KindIcon kind="debate" />,
      },
      if: { arg: "variant", eq: "icon" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof RowAside>;

export const Icon: Story = {
  args: { variant: "icon", icon: <VoteIcon vote="yes" />, text: "Za" },
};

export const TwoLines: Story = {
  args: { variant: "twoLines", text: "Za", note: "sprawozdawczyni" },
};

export const Value: Story = {
  args: { variant: "value", text: "Za", note: "sprawozdawczyni" },
};

export const Examples: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-2">
        <p className="m-0 text-sm text-gi-dark-gray">Głos (MPVotingRow)</p>
        <div className="flex flex-wrap gap-12">
          <RowAside variant="icon" icon={<VoteIcon vote="yes" />} text="Za" />
          <RowAside
            variant="icon"
            icon={<VoteIcon vote="no" />}
            text="Przeciw"
          />
          <RowAside
            variant="icon"
            icon={<VoteIcon vote="abstain" />}
            text="Wstrzymał się"
          />
          <RowAside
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
          <RowAside
            variant="icon"
            icon={<KindIcon kind="debate" />}
            text="Debata"
          />
          <RowAside
            variant="icon"
            icon={<KindIcon kind="statement" />}
            text="Oświadczenie"
          />
          <RowAside
            variant="icon"
            icon={<KindIcon kind="question" />}
            text="Pytanie"
          />
          <RowAside
            variant="icon"
            icon={<KindIcon kind="procedural" />}
            text="Sprawa formalna"
          />
        </div>
      </section>
      <section className="flex flex-col gap-2">
        <p className="m-0 text-sm text-gi-dark-gray">
          Obecność (CommitteeMeetingRow)
        </p>
        <div className="flex flex-wrap gap-12">
          <RowAside
            variant="icon"
            icon={<VoteIcon vote="yes" />}
            text="Obecna"
          />
          <RowAside
            variant="icon"
            icon={<VoteIcon vote="no" />}
            text="Nieobecna"
          />
        </div>
      </section>
    </div>
  ),
};

export const LongText: Story = {
  render: () => (
    <div className="flex flex-wrap gap-12">
      <RowAside
        variant="icon"
        icon={<KindIcon kind="procedural" />}
        text={LONG_TEXT}
      />
      <RowAside variant="twoLines" text={LONG_TEXT} note={LONG_TEXT} />
      <div className="w-60">
        <RowAside variant="value" text={LONG_TEXT} note={LONG_TEXT} />
      </div>
    </div>
  ),
};

export const InRowBase: Story = {
  render: () => (
    <div className="flex flex-col divide-y divide-gi-light-gray-dark">
      <RowBase
        as="div"
        title="Projekt ustawy o zmianie Kodeksu karnego"
        tags={["Druk nr 1190", "12.09.2026"]}
        end={
          <RowAside variant="icon" icon={<VoteIcon vote="yes" />} text="Za" />
        }
      />
      <RowBase
        as="div"
        title="Komisja Sprawiedliwości i Praw Człowieka"
        tags={["posiedzenie 64"]}
        end={<RowAside variant="twoLines" text="Za" note="sprawozdawczyni" />}
      />
      <RowBase
        as="div"
        title="Komisja Zdrowia"
        caption="Członek"
        end={
          <RowAside
            variant="value"
            text="11 z 12 posiedzeń"
            note="frekwencja 92%"
          />
        }
      />
    </div>
  ),
};

export const NoNote: Story = {
  args: { variant: "value", text: "11 z 12 posiedzeń" },
};

export const EmptyText: Story = {
  args: { variant: "twoLines", text: "", note: "sprawozdawczyni" },
};
