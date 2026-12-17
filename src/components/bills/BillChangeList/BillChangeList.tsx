import { Trans } from "@lingui/react/macro";
import { AiNote } from "@/components/shared/AiNote/AiNote";
import { PillTab } from "@/components/shared/PillTab/PillTab";
import type { BillChangeListProps } from "./BillChangeList.types";

export const BillChangeList = ({
  paragraphs,
  audiences = [],
  showAiNote = true,
}: BillChangeListProps) => {
  const texts = paragraphs.map((text) => text.trim()).filter(Boolean);
  const tags = audiences.filter(({ label }) => label.trim() !== "");

  if (texts.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        {texts.map((text, index) => (
          <p
            key={`${index}-${text}`}
            className="m-0 text-base leading-5 wrap-break-word text-gi-primary"
          >
            {text}
          </p>
        ))}
      </div>
      {tags.length > 0 ? (
        <div className="flex flex-col gap-2">
          <h3 className="m-0 text-base leading-5 font-bold text-gi-primary">
            <Trans>Kogo dotyczy</Trans>
          </h3>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {tags.map(({ label, count }, index) => (
              <li key={`${index}-${label}`} className="flex max-w-full">
                <PillTab label={label} count={count} variant="inactive" />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {showAiNote ? <AiNote /> : null}
    </div>
  );
};
