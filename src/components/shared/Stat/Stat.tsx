import { Trans } from "@lingui/react/macro";
import type {
  StatDefaultProps,
  StatGraphic,
  StatProps,
  StatTileProps,
  StatTone,
} from "./Stat.types";
import { StatFill } from "./StatFill/StatFill";
import { StatScale } from "./StatScale/StatScale";
import { StepsBar } from "./StepsBar/StepsBar";

export const STAT_TEST_IDS = {
  root: "stat",
  caption: "stat-caption",
  skeleton: "stat-skeleton",
  skeletonPill: "stat-skeleton-pill",
} as const;

const NO_GRAPHIC: StatGraphic = { type: "none" };

const CARD_CLASS_NAME =
  "flex w-full min-w-0 flex-col rounded-2xl p-6 wrap-break-word";

const TONE_CLASS_NAMES: Record<StatTone, { card: string; text: string }> = {
  light: {
    card: "border border-gi-primary/20 bg-white",
    text: "text-gi-primary",
  },
  dark: { card: "bg-gi-primary", text: "text-white" },
};

const VALUE_CLASS_NAME =
  "m-0 font-(family-name:--font-heading) text-[2rem] leading-10 font-bold";

const CAPTION_CLASS_NAME = "m-0 text-base leading-5";

const CAPTION_TONE_CLASS_NAMES: Record<StatTone, string> = {
  light: "text-gi-dark-gray",
  dark: "text-white",
};

const NoData = () => <Trans>brak danych</Trans>;

type GraphicProps = {
  graphic: StatGraphic;
  hasValue: boolean;
};

const Graphic = ({ graphic, hasValue }: GraphicProps) => {
  if (graphic.type === "fill") {
    return (
      <StatFill
        percent={hasValue ? graphic.percent : null}
        tooltip={graphic.tooltip}
      />
    );
  }

  if (graphic.type === "position") {
    return (
      <StatScale
        position={hasValue ? graphic.position : null}
        medianPosition={graphic.medianPosition}
        typicalRange={graphic.typicalRange}
        tooltip={graphic.tooltip}
      />
    );
  }

  if (graphic.type === "steps") {
    return (
      <StepsBar
        level={hasValue ? graphic.level : null}
        tooltips={graphic.tooltips}
      />
    );
  }

  return null;
};

const SKELETON_PILL_TONE_CLASS_NAMES: Record<StatTone, string> = {
  light: "bg-gi-ash",
  dark: "bg-white/20",
};

type StatSkeletonProps = {
  tone: StatTone;
};

const StatSkeleton = ({ tone }: StatSkeletonProps) => (
  <div
    aria-busy="true"
    data-testid={STAT_TEST_IDS.skeleton}
    className={`${CARD_CLASS_NAME} ${TONE_CLASS_NAMES[tone].card} gap-2`}
  >
    <div
      data-testid={STAT_TEST_IDS.skeletonPill}
      className={`h-5 w-40 max-w-full rounded-full ${SKELETON_PILL_TONE_CLASS_NAMES[tone]}`}
    />
    <div
      data-testid={STAT_TEST_IDS.skeletonPill}
      className={`h-10 w-30 max-w-full rounded-full ${SKELETON_PILL_TONE_CLASS_NAMES[tone]}`}
    />
    <span className="sr-only">
      <Trans>Ładowanie</Trans>
    </span>
  </div>
);

const StatDefault = ({
  label,
  value,
  description,
  graphic = NO_GRAPHIC,
  tone = "light",
}: StatDefaultProps) => {
  const toneClassNames = TONE_CLASS_NAMES[tone];

  return (
    <div
      data-testid={STAT_TEST_IDS.root}
      className={`${CARD_CLASS_NAME} ${toneClassNames.card} gap-4`}
    >
      <div className="flex flex-col gap-2">
        <dl className={`m-0 flex flex-col gap-2 ${toneClassNames.text}`}>
          <dt className="text-base leading-5 font-bold">{label}</dt>
          <dd className={VALUE_CLASS_NAME}>{value ?? <NoData />}</dd>
        </dl>
        {description ? (
          <p
            data-testid={STAT_TEST_IDS.caption}
            className={`${CAPTION_CLASS_NAME} ${CAPTION_TONE_CLASS_NAMES.light}`}
          >
            {description}
          </p>
        ) : null}
      </div>
      <Graphic graphic={graphic} hasValue={value !== null} />
    </div>
  );
};

const StatTile = ({ value, caption, tone = "light" }: StatTileProps) => (
  <div
    data-testid={STAT_TEST_IDS.root}
    className={`${CARD_CLASS_NAME} ${TONE_CLASS_NAMES[tone].card} gap-2`}
  >
    <p className={`${VALUE_CLASS_NAME} ${TONE_CLASS_NAMES[tone].text}`}>
      {value ?? <NoData />}
    </p>
    {caption ? (
      <p
        data-testid={STAT_TEST_IDS.caption}
        className={`${CAPTION_CLASS_NAME} ${CAPTION_TONE_CLASS_NAMES[tone]}`}
      >
        {caption}
      </p>
    ) : null}
  </div>
);

export const Stat = (props: StatProps) => {
  if (props.loading) {
    return <StatSkeleton tone={props.tone ?? "light"} />;
  }

  return props.variant === "tile" ? (
    <StatTile {...props} />
  ) : (
    <StatDefault {...props} />
  );
};
