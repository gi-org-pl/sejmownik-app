import type { ReactNode } from "react";

export type CalloutHeadingLevel = 2 | 3 | 4; // poziom nagłówka, domyślnie 3

export type CalloutWhatChangedProps = {
  title: string; // nagłówek, np. "Co to jest interpelacja?"
  children: ReactNode; // wyjaśnienie: jeden lub kilka <p>, także z linkiem
  headingLevel?: CalloutHeadingLevel;
};
