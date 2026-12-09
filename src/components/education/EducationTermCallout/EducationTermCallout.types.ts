import type { ReactNode } from "react";

export type EducationTermCalloutHeadingLevel = 2 | 3 | 4; // poziom nagłówka, domyślnie 3

export type EducationTermCalloutProps = {
  title: string; // nagłówek, np. "Co to jest interpelacja?"
  children: ReactNode; // wyjaśnienie: jeden lub kilka <p>, także z linkiem
  headingLevel?: EducationTermCalloutHeadingLevel;
};
