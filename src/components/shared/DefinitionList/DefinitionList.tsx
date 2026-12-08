import { Modal } from "@gi-org-pl/athena";
import { useEffect, useState } from "react";
import { ModuleHead } from "@/components/shared/ModuleHead/ModuleHead";
import { SourceLink } from "@/components/shared/SourceLink/SourceLink";
import type { DefinitionListProps } from "./DefinitionList.types";

const warnDuplicateKeys = (keys: string[]) => {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  for (const key of keys) {
    if (seen.has(key)) {
      duplicates.add(key);
    }
    seen.add(key);
  }

  if (duplicates.size > 0) {
    console.warn(
      `DefinitionList: duplicate item key(s): ${[...duplicates].join(", ")}. Falling back to index for React keys.`,
    );
  }
};

export const DefinitionList = ({
  title,
  items,
  emptyMessage,
  info,
  source,
  headingLevel = 2,
}: DefinitionListProps) => {
  const [isInfoOpen, setIsInfoOpen] = useState(false);

  useEffect(() => {
    warnDuplicateKeys(items.map((item) => item.key));
  }, [items]);

  const seenKeys = new Set<string>();

  return (
    <div className="flex w-full flex-col gap-4">
      <section className="flex w-full flex-col gap-4 rounded-2xl border border-gi-ash bg-background p-4">
        <ModuleHead
          title={title}
          as={`h${headingLevel}`}
          onInfoClick={info ? () => setIsInfoOpen(true) : undefined}
        />

        {items.length === 0 ? (
          emptyMessage ? (
            <p className="m-0 text-sm leading-5 font-normal text-gi-dark-gray">
              {emptyMessage}
            </p>
          ) : null
        ) : (
          <dl className="m-0 flex flex-col gap-4">
            {items.map((item, index) => {
              const isDuplicate = seenKeys.has(item.key);
              seenKeys.add(item.key);
              const reactKey = isDuplicate ? String(index) : item.key;
              const isLast = index === items.length - 1;

              return (
                <div
                  key={reactKey}
                  className={`flex flex-col gap-0.5${isLast ? "" : " border-b border-gi-ash pb-4"}`}
                >
                  <dt className="text-base leading-5 font-bold text-gi-primary">
                    {item.term}
                  </dt>
                  {item.description !== null ? (
                    <dd className="m-0 text-sm leading-5 font-normal text-gi-dark-gray">
                      {item.description}
                    </dd>
                  ) : null}
                </div>
              );
            })}
          </dl>
        )}
      </section>

      {source ? <SourceLink text={source.label} href={source.href} /> : null}

      {info ? (
        <Modal
          title={title}
          isOpen={isInfoOpen}
          onClose={() => setIsInfoOpen(false)}
        >
          {info}
        </Modal>
      ) : null}
    </div>
  );
};
