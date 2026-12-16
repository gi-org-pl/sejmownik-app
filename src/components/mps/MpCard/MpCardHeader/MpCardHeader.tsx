import { Avatar } from "@gi-org-pl/athena";
import { PartyLogo } from "@/components/shared/PartyLogo/PartyLogo";
import type { MpCardHeaderProps } from "./MpCardHeader.types";

export const MpCardHeader = ({
  fullName,
  clubName,
  clubLogoSrc,
  showAvatar,
}: MpCardHeaderProps) => (
  <span className="flex min-w-0 items-center gap-3">
    {showAvatar ? (
      <span aria-hidden="true" className="relative flex shrink-0">
        <Avatar
          name={fullName}
          fallback="initials"
          size="large"
          className="size-12 bg-white font-(family-name:--font-heading) text-lg leading-6 [&>div]:font-bold [&>div]:text-gi-light-primary"
        />
        {clubName === null ? null : (
          <span className="absolute bottom-0 left-0 flex">
            <PartyLogo name={clubName} logoSrc={clubLogoSrc} size="small" />
          </span>
        )}
      </span>
    ) : null}
    <span className="line-clamp-2 min-w-0 text-base leading-5 font-bold wrap-break-word text-gi-light-primary">
      {fullName}
    </span>
  </span>
);
