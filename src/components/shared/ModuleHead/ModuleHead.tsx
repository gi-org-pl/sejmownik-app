import { useLingui } from "@lingui/react/macro";
import { useEffect } from "react";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { ModuleHeadProps } from "./ModuleHead.types";

export const ModuleHead = ({
  title,
  onInfoClick,
  infoLabel,
  as: Heading = "h3",
}: ModuleHeadProps) => {
  const { t } = useLingui();
  const hasTitle = title.trim() !== "";

  useEffect(() => {
    if (!import.meta.env.DEV || hasTitle) {
      return;
    }

    console.warn("ModuleHead: empty title, nothing is rendered.");
  }, [hasTitle]);

  if (!hasTitle) {
    return null;
  }

  return (
    <div className="flex w-full items-center gap-4">
      <Heading className="m-0 min-w-0 flex-1 rounded-lg border border-gi-light-gray-dark bg-white px-2 py-1.5 text-center text-base leading-normal font-bold tracking-normal wrap-break-word text-gi-primary">
        {title}
      </Heading>

      {onInfoClick ? (
        <button
          type="button"
          aria-label={infoLabel?.trim() || t`Co to znaczy?`}
          onClick={onInfoClick}
          className={`flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-gi-ash p-0 text-base leading-5 font-bold text-gi-primary hover:bg-gi-dark-ash ${FOCUS_CLASS_NAME}`}
        >
          <span aria-hidden="true">i</span>
        </button>
      ) : null}
    </div>
  );
};
