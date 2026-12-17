import { Avatar } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { PartyLogo } from "@/components/shared/PartyLogo/PartyLogo";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { MpProfileTerms } from "../MpProfileTerms/MpProfileTerms";
import {
  MP_PROFILE_HEADER_AVATAR_SIZE_CLASS_NAME,
  MP_PROFILE_HEADER_CARD_CLASS_NAME,
  MP_PROFILE_HEADER_DETAILS_CLASS_NAME,
  MP_PROFILE_HEADER_TEST_IDS,
} from "./MpProfileHeader.constants";
import type {
  MpProfileHeaderProps,
  MpProfileHeaderReadyProps,
} from "./MpProfileHeader.types";

type ClubLinkProps = {
  href: string | null;
  children: ReactNode;
};

const ClubLink = ({ href, children }: ClubLinkProps) =>
  href === null ? (
    children
  ) : (
    <Link
      to={href}
      className={`inline-flex max-w-full rounded-full no-underline hover:opacity-80 ${FOCUS_CLASS_NAME}`}
    >
      {children}
    </Link>
  );

const MpProfileHeaderSkeleton = () => (
  <div
    aria-busy="true"
    data-testid={MP_PROFILE_HEADER_TEST_IDS.skeleton}
    className={MP_PROFILE_HEADER_CARD_CLASS_NAME}
  >
    <div
      className={`${MP_PROFILE_HEADER_AVATAR_SIZE_CLASS_NAME} shrink-0 rounded-full bg-white`}
    />
    <div className={`${MP_PROFILE_HEADER_DETAILS_CLASS_NAME} w-full`}>
      <div className="h-7 w-60 max-w-full rounded-full bg-white md:h-10 md:w-105" />
      <div className="hidden h-8 w-30 rounded-full bg-white md:block" />
      <div className="h-10 w-40 max-w-full rounded-full bg-white" />
    </div>
    <span className="sr-only">
      <Trans>Ładowanie</Trans>
    </span>
  </div>
);

const MpProfileHeaderReady = ({
  firstName,
  lastName,
  clubName,
  clubLogoSrc,
  clubHref,
  currentTermNumber,
  terms,
  showAvatar = true,
}: MpProfileHeaderReadyProps) => {
  const fullName = `${firstName} ${lastName}`;
  const club = clubName?.trim() ? clubName : null;
  const hasCornerLogo = showAvatar && club !== null;

  return (
    <header className={MP_PROFILE_HEADER_CARD_CLASS_NAME}>
      {showAvatar ? (
        <div className="relative shrink-0">
          <Avatar
            name={fullName}
            fallback="initials"
            aria-hidden="true"
            dataTestId={MP_PROFILE_HEADER_TEST_IDS.avatar}
            className={`${MP_PROFILE_HEADER_AVATAR_SIZE_CLASS_NAME} bg-white text-[1.75rem] leading-9 md:text-[2.5rem] md:leading-12 *:font-(family-name:--font-heading) *:font-bold`}
          />
          {hasCornerLogo ? (
            <span
              data-testid={MP_PROFILE_HEADER_TEST_IDS.cornerLogo}
              className="absolute bottom-0 left-0 md:hidden"
            >
              <ClubLink href={clubHref}>
                <PartyLogo name={club} logoSrc={clubLogoSrc} />
              </ClubLink>
            </span>
          ) : null}
        </div>
      ) : null}
      <div className={MP_PROFILE_HEADER_DETAILS_CLASS_NAME}>
        <h1 className="m-0 font-(family-name:--font-heading) text-[1.75rem] leading-9 font-bold wrap-break-word text-gi-primary md:text-[2rem] md:leading-10">
          {fullName}
        </h1>
        <div className="flex flex-col items-start gap-4">
          <div
            data-testid={MP_PROFILE_HEADER_TEST_IDS.club}
            className={`max-w-full ${hasCornerLogo ? "hidden md:flex" : "flex"}`}
          >
            {club === null ? (
              <p className="m-0 text-base leading-5 text-gi-dark-gray">
                <Trans>Brak danych o klubie</Trans>
              </p>
            ) : (
              <ClubLink href={clubHref}>
                <PartyLogo name={club} logoSrc={clubLogoSrc} showName />
              </ClubLink>
            )}
          </div>
          <MpProfileTerms terms={terms} currentTermNumber={currentTermNumber} />
        </div>
      </div>
    </header>
  );
};

export const MpProfileHeader = (props: MpProfileHeaderProps) =>
  props.loading ? (
    <MpProfileHeaderSkeleton />
  ) : (
    <MpProfileHeaderReady {...props} />
  );
