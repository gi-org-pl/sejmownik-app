export type BillDocumentRowElement = "li" | "div";

export type BillDocumentRowProps = {
  printNumber: string;
  description: string | null;
  date: string | null;
  href: string;
  as?: BillDocumentRowElement;
};
