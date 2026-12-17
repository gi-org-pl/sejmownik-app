import { useLingui } from "@lingui/react/macro";
import { ArrowButton } from "@/components/shared/ArrowButton/ArrowButton";
import chevronRightIcon from "@/assets/icons/chevron-right.svg";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import {
  NO_NAVIGATION,
  SECTION_HEADER_ARROW_CLASS_NAME,
  SECTION_HEADER_ICON_CLASS_NAME,
  SECTION_HEADER_ICON_DIRECTION_CLASS_NAMES,
  SECTION_HEADER_TITLE_CLASS_NAME,
} from "./SectionHeader.constants";
import type {
  SectionHeaderArrowDirection,
  SectionHeaderProps,
} from "./SectionHeader.types";

type ArrowProps = {
  direction: SectionHeaderArrowDirection;
  label: string;
  disabled?: boolean;
  onClick: () => void;
};

const Arrow = ({ direction, label, disabled = false, onClick }: ArrowProps) => (
  <button
    type="button"
    aria-label={label}
    disabled={disabled}
    onClick={onClick}
    className={SECTION_HEADER_ARROW_CLASS_NAME}
  >
    <span
      aria-hidden="true"
      className={`${SECTION_HEADER_ICON_CLASS_NAME} ${SECTION_HEADER_ICON_DIRECTION_CLASS_NAMES[direction]}`}
      style={getIconMaskStyle(chevronRightIcon)}
    />
  </button>
);

export const SectionHeader = ({
  title,
  level = 1,
  navigation = NO_NAVIGATION,
}: SectionHeaderProps) => {
  const { t } = useLingui();

  if (title.trim() === "") {
    return null;
  }

  const Heading = `h${level}` as const;
  const heading = (
    <Heading className={SECTION_HEADER_TITLE_CLASS_NAME}>{title}</Heading>
  );

  if (navigation.type === "none") {
    return heading;
  }

  return (
    <div className="flex w-full min-w-0 items-start justify-between gap-4">
      <div className="min-w-0">{heading}</div>
      <div className="flex shrink-0 gap-2">
        {navigation.type === "single" ? (
          <ArrowButton
            onClick={navigation.onClick}
            label={t`Zobacz więcej: ${title}`}
          />
        ) : (
          <>
            <Arrow
              direction="previous"
              label={t`Poprzednie`}
              disabled={navigation.previousDisabled}
              onClick={navigation.onPrevious}
            />
            <Arrow
              direction="next"
              label={t`Następne`}
              disabled={navigation.nextDisabled}
              onClick={navigation.onNext}
            />
          </>
        )}
      </div>
    </div>
  );
};
