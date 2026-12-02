import { Trans } from "@lingui/react/macro";
import { Fact } from "../Fact/Fact";
import type {
  StatBar,
  StatDefaultProps,
  StatProps,
  StatTileProps,
} from "./Stat.types";
import { StepsBar } from "./StepsBar/StepsBar";

const NO_BAR: StatBar = { type: "none" };

const VALUE_CLASS_NAME =
  "m-0 font-(family-name:--font-heading) text-4xl leading-[normal] font-bold wrap-break-word";

const NoData = () => <Trans>brak danych</Trans>;

type StatGraphicProps = {
  bar: StatBar;
  hasValue: boolean;
};

// Stat shows the label and the value as text itself, so Fact is given empty
// texts and must not repeat them. A graphic without a value is drawn empty.
const StatGraphic = ({ bar, hasValue }: StatGraphicProps) => {
  if (bar.type === "fill") {
    return (
      <div aria-hidden="true" className="py-[5px]">
        <Fact
          kind="fill"
          label=""
          percent={hasValue ? (bar.percent ?? 0) : 0}
          layout="barOnly"
          size="big"
        />
      </div>
    );
  }

  if (bar.type === "position") {
    return (
      <Fact
        kind="position"
        label=""
        value=""
        position={hasValue ? bar.position : null}
        medianPosition={bar.medianPosition}
        typicalRange={bar.typicalRange}
        layout="barOnly"
        size="big"
      />
    );
  }

  if (bar.type === "steps") {
    return <StepsBar level={hasValue ? bar.level : null} />;
  }

  return null;
};

const StatDefault = ({
  label,
  value,
  description,
  bar = NO_BAR,
}: StatDefaultProps) => (
  <div className="flex w-full min-w-0 flex-col gap-4 rounded-2xl border border-gi-light-gray-dark bg-white p-4">
    <dl className="m-0 flex flex-col gap-2">
      <dt className="text-base leading-[normal] font-bold wrap-break-word text-gi-primary">
        {label}
      </dt>
      <dd className={`${VALUE_CLASS_NAME} text-gi-light-primary`}>
        {value ?? <NoData />}
      </dd>
    </dl>
    <StatGraphic bar={bar} hasValue={value !== null} />
    {description ? (
      <p
        data-testid="stat-caption"
        className="m-0 text-sm leading-[normal] wrap-break-word text-gi-dark-gray"
      >
        {description}
      </p>
    ) : null}
  </div>
);

const StatTile = ({ value, caption }: StatTileProps) => (
  <div className="flex w-full min-w-0 flex-col gap-2 rounded-2xl bg-gi-primary p-6">
    <p className={`${VALUE_CLASS_NAME} text-white`}>{value ?? <NoData />}</p>
    <p
      data-testid="stat-caption"
      className="m-0 text-base leading-[normal] wrap-break-word text-gi-dark-ash"
    >
      {caption}
    </p>
  </div>
);

export const Stat = (props: StatProps) =>
  props.variant === "tile" ? (
    <StatTile {...props} />
  ) : (
    <StatDefault {...props} />
  );
