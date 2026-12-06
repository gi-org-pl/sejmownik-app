export type MpTab = {
  id: string;
  label: string;
  href: string;
};

export type MpTabsProps = {
  tabs: MpTab[];
  activeId: string;
};
