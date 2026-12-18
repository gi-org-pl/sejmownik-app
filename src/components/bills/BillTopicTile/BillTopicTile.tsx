import { plural, t } from "@lingui/core/macro";
import { Link } from "react-router";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BILL_TOPIC_TILE_TEST_IDS } from "./BillTopicTile.constants";
import type { BillTopicTileProps } from "./BillTopicTile.types";

export const BillTopicTile = ({
  topic,
  billsCount,
  icon,
  href,
}: BillTopicTileProps) => {
  const countLabel =
    billsCount === null
      ? null
      : plural(billsCount, {
          one: "# ustawa",
          few: "# ustawy",
          many: "# ustaw",
          other: "# ustawy",
        });
  const accessibleName =
    countLabel === null ? topic : t`${topic}, ${countLabel}`;

  return (
    <Link
      to={href}
      aria-label={accessibleName}
      className={`group flex h-full items-center gap-3 rounded-2xl border border-gi-dark-ash bg-white p-4 no-underline transition-colors hover:bg-gi-ash ${FOCUS_CLASS_NAME}`}
    >
      <span
        aria-hidden="true"
        data-testid={BILL_TOPIC_TILE_TEST_IDS.icon}
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gi-ash text-gi-light-primary transition-colors group-hover:bg-gi-dark-ash *:size-5"
      >
        {icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-base leading-5 font-bold wrap-break-word text-gi-primary">
          {topic}
        </span>
        {countLabel === null ? null : (
          <span className="text-sm leading-5 text-gi-dark-gray">
            {countLabel}
          </span>
        )}
      </span>
    </Link>
  );
};
