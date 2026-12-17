export type PartyLogoSize = "large" | "small";

export type PartyLogoProps = {
  name: string;
  logoSrc?: string;
  size?: PartyLogoSize;
  showName?: boolean;
  wrapName?: boolean;
};
