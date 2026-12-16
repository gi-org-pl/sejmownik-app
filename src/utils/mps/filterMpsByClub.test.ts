import type { MpCardData } from "@/components/mps/MpCard/MpCard.types";
import { filterMpsByClub } from "./filterMpsByClub";

const createMp = (id: number, clubName: string | null): MpCardData => ({
  id,
  firstName: "Jan",
  lastName: "Kowalski",
  clubName,
  participationPercent: null,
  interpellationsCount: null,
});

const MPS = [createMp(1, "Razem"), createMp(2, null), createMp(3, "Razem")];

describe("filterMpsByClub", () => {
  it("returns everyone when no club is selected", () => {
    expect(filterMpsByClub(MPS, null)).toBe(MPS);
  });

  it("returns only the MPs of the selected club", () => {
    expect(filterMpsByClub(MPS, "razem").map((mp) => mp.id)).toEqual([1, 3]);
  });
});
