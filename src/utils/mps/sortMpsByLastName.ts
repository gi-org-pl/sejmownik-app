import type { MpCardData } from "@/components/mps/MpCard/MpCard.types";

export type MpsSortDirection = "asc" | "desc";

const collator = new Intl.Collator("pl");

export const sortMpsByLastName = (
  mps: MpCardData[],
  direction: MpsSortDirection,
): MpCardData[] =>
  [...mps].sort((first, second) => {
    const order =
      collator.compare(first.lastName, second.lastName) ||
      collator.compare(first.firstName, second.firstName);

    return direction === "asc" ? order : -order;
  });
