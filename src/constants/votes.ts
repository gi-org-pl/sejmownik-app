import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import type { Attendance, Vote } from "@/types/votes";

export const VOTES: Vote[] = ["yes", "no", "abstain", "absent"];

export const NULL_VOTE_LABEL: MessageDescriptor = msg({
  id: "vote-badge.null",
  message: "brak danych",
});

export const VOTE_LABELS: Record<Vote, MessageDescriptor> = {
  yes: msg({ id: "vote-badge.yes", message: "Za" }),
  no: msg({ id: "vote-badge.no", message: "Przeciw" }),
  abstain: msg({ id: "vote-badge.abstain", message: "Wstrzymał się" }),
  absent: msg({ id: "vote-badge.absent", message: "Nie głosował" }),
};

export const getVoteLabel = (vote: Vote | null): MessageDescriptor =>
  vote === null ? NULL_VOTE_LABEL : VOTE_LABELS[vote];

export const ATTENDANCE_LABELS: Record<Attendance, MessageDescriptor> = {
  present: msg`Obecna`,
  absent: msg`Nieobecna`,
};
