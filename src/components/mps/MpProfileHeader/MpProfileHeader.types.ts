export type MpProfileHeaderReadyProps = {
  loading?: false;
  firstName: string;
  lastName: string;
  clubName: string | null;
  clubLogoSrc?: string;
  clubHref: string | null;
  currentTermNumber: number;
  terms: number[];
  showAvatar?: boolean;
};

export type MpProfileHeaderLoadingProps = {
  loading: true;
};

export type MpProfileHeaderProps =
  | MpProfileHeaderReadyProps
  | MpProfileHeaderLoadingProps;
