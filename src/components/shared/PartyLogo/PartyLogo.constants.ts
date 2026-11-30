import type { PartyLogoSize } from "./PartyLogo.types";

export const PARTY_LOGO_TEST_ID = "party-logo";

type PartyLogoSizeConfig = {
  containerClassName: string;
  circleClassName: string;
  letterClassName: string;
  nameClassName: string;
};

export const PARTY_LOGO_SIZES: Record<PartyLogoSize, PartyLogoSizeConfig> = {
  large: {
    containerClassName: "gap-2",
    circleClassName: "size-8",
    letterClassName: "text-xs",
    nameClassName: "text-base leading-5 font-bold",
  },
  small: {
    containerClassName: "gap-1.5",
    circleClassName: "size-4",
    letterClassName: "text-[8px]",
    nameClassName: "text-sm leading-4 font-normal",
  },
};
