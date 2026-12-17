import { Trans } from "@lingui/react/macro";
import infoIcon from "@/assets/icons/info.svg";
import { CircleIcon } from "@/components/shared/CircleIcon/CircleIcon";
import { AI_NOTE_TEST_IDS } from "./AiNote.constants";
import type { AiNoteProps } from "./AiNote.types";

export const AiNote = ({ text }: AiNoteProps) => (
  <div role="note" className="flex items-start gap-2">
    <CircleIcon
      iconUrl={infoIcon}
      forcedColor="button"
      testId={AI_NOTE_TEST_IDS.icon}
    />
    <p className="m-0 min-w-0 text-sm leading-5 wrap-break-word text-gi-dark-gray">
      {text?.trim() ? (
        text
      ) : (
        <Trans>
          Podsumowanie przygotowała sztuczna inteligencja na podstawie
          dostępnych druków. Może zawierać błędy, wiążący jest tekst ustawy.
        </Trans>
      )}
    </p>
  </div>
);
