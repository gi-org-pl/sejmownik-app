export type MpCardVariant = "full" | "simple";

export type MpCardData = {
  id: number;
  firstName: string;
  lastName: string;
  clubName: string | null;
  clubLogoSrc?: string;
  variant?: MpCardVariant;
  participationPercent: number | null;
  interpellationsCount: number | null;
  showAvatar?: boolean;
  loading?: false;
};

export type MpCardLoadingProps = {
  loading: true;
  variant?: MpCardVariant;
};

export type MpCardProps = MpCardData | MpCardLoadingProps;
