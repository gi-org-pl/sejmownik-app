import type { ReactNode } from "react";

export type BillTopicTileProps = {
  topic: string;
  billsCount: number | null;
  icon: ReactNode;
  href: string;
};
