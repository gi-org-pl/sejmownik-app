import { Trans } from "@lingui/react/macro";
import infoIcon from "@/assets/icons/info.svg";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { AI_NOTE_TEST_IDS } from "./AiNote.constants";
import type { AiNoteProps } from "./AiNote.types";

export const AiNote = ({ text }: AiNoteProps) => (
  <div role="note" className="flex items-start gap-2">
    <span
      aria-hidden="true"
      data-testid={AI_NOTE_TEST_IDS.icon}
      className="flex size-6 shrink-0 rounded-full bg-gi-ash text-gi-light-primary"
    >
      <span
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-6 mask-contain`}
        style={getIconMaskStyle(infoIcon)}
      />
    </span>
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
