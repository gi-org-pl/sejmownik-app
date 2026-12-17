import { useState } from "react";
import { PARTY_LOGO_SIZES, PARTY_LOGO_TEST_ID } from "./PartyLogo.constants";
import type { PartyLogoProps } from "./PartyLogo.types";

export const PartyLogo = ({
  name,
  logoSrc,
  size = "large",
  showName = false,
  wrapName = false,
}: PartyLogoProps) => {
  const [failedSrc, setFailedSrc] = useState<string | undefined>();

  const trimmedName = name.trim();
  if (trimmedName === "") {
    if (import.meta.env.DEV) {
      console.warn("PartyLogo: name is empty");
    }
    return null;
  }

  const config = PARTY_LOGO_SIZES[size];
  const hasImage = !!logoSrc && failedSrc !== logoSrc;
  const letter = Array.from(trimmedName)[0].toLocaleUpperCase("pl");
  const circleClassName = `${config.circleClassName} shrink-0 rounded-full`;

  const logo = hasImage ? (
    <img
      src={logoSrc}
      alt={showName ? "" : trimmedName}
      className={`${circleClassName} object-cover`}
      onError={() => setFailedSrc(logoSrc)}
    />
  ) : (
    <span
      role={showName ? undefined : "img"}
      aria-label={showName ? undefined : trimmedName}
      aria-hidden={showName ? true : undefined}
      className={`${circleClassName} flex items-center justify-center bg-gi-primary font-bold text-white`}
    >
      <span aria-hidden="true" className={config.letterClassName}>
        {letter}
      </span>
    </span>
  );

  if (!showName) {
    return (
      <span data-testid={PARTY_LOGO_TEST_ID} className="inline-flex">
        {logo}
      </span>
    );
  }

  return (
    <span
      data-testid={PARTY_LOGO_TEST_ID}
      className={`inline-flex max-w-full items-center ${config.containerClassName}`}
    >
      {logo}
      <span
        className={`min-w-0 text-gi-primary ${wrapName ? "wrap-break-word" : "truncate"} ${config.nameClassName}`}
      >
        {trimmedName}
      </span>
    </span>
  );
};
