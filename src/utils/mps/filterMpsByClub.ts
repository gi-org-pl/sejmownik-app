import type { MpCardData } from "@/components/mps/MpCard/MpCard.types";
import { getClubId } from "./getClubOptions";

export const filterMpsByClub = (
  mps: MpCardData[],
  clubId: string | null,
): MpCardData[] =>
  clubId === null
    ? mps
    : mps.filter(
        (mp) => mp.clubName !== null && getClubId(mp.clubName) === clubId,
      );
