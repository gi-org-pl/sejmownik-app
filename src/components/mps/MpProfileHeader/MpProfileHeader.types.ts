import type { MpTerm } from "../MpProfileTerms/MpProfileTerms.types";

export type MpProfileHeaderProps = {
  firstName: string;
  lastName: string;
  photoUrl: string | null;
  clubName: string | null;
  clubHref: string | null;
  currentTermNumber: number;
  terms: MpTerm[];
};
