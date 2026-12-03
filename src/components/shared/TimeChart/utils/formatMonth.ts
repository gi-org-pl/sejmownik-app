import { isValidMonth } from "./isValidMonth";

const formatter = new Intl.DateTimeFormat("pl-PL", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const formatMonth = (month: string): string =>
  isValidMonth(month) ? formatter.format(new Date(`${month}-01`)) : month;
