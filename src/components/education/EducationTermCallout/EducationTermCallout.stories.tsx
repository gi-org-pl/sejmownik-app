import type { Meta, StoryObj } from "@storybook/react-vite";
import { EducationTermCallout } from "./EducationTermCallout";

const meta = {
  title: "Education/EducationTermCallout",
  component: EducationTermCallout,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A dark box that explains a term above a section. The parent writes and translates the `title` and the explanation (`children`, one or more paragraphs, a paragraph may contain a link).",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 796, maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    title: "Co to jest interpelacja?",
    children: (
      <>
        <p>
          Pisemne pytanie posła do ministra lub innego przedstawiciela rządu w
          ważnej sprawie publicznej.
        </p>
        <p>
          Odpowiedź należy się w ciągu 21 dni. Zapytanie to krótsza, mniej
          formalna wersja.
        </p>
      </>
    ),
  },
} satisfies Meta<typeof EducationTermCallout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OneParagraph: Story = {
  args: {
    title: "Co oznacza głos posła?",
    children: (
      <p>
        Poseł głosuje „za”, „przeciw” albo „wstrzymuję się”. Może też nie wziąć
        udziału w głosowaniu.
      </p>
    ),
  },
};

export const WithLink: Story = {
  args: {
    title: "Co to jest dyscyplina klubowa?",
    children: (
      <p>
        Klub może oczekiwać, że jego posłowie zagłosują tak samo. Więcej
        przeczytasz w <a href="/zrozum">wyjaśnieniu zasad głosowania</a>.
      </p>
    ),
  },
};

export const LongText: Story = {
  args: {
    title:
      "Co to jest interpelacja i czym różni się od zapytania poselskiego w sprawach bieżących?",
    children: (
      <p>
        Pisemne pytanie posła do ministra lub innego przedstawiciela rządu w
        ważnej sprawie publicznej. Odpowiedź należy się w ciągu 21 dni, a jeśli
        sprawa jest szczególnie złożona, minister może poprosić o więcej czasu i
        wyjaśnić, dlaczego odpowiedź potrwa dłużej. Zapytanie to krótsza, mniej
        formalna wersja, na którą odpowiedź również jest publiczna i trafia do
        archiwum Sejmu razem z treścią pytania.
      </p>
    ),
  },
};
