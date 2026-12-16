import { Trans } from "@lingui/react/macro";
import type { RowAsideProps } from "./RowAside.types";

const isBlank = (text: string | undefined) => !text?.trim();

export const RowAside = (props: RowAsideProps) => {
  const { variant, text, note } = props;
  const content = isBlank(text) ? <Trans>brak danych</Trans> : text;
  const noteLine = isBlank(note) ? null : (
    <p className="m-0 text-sm leading-5 font-normal wrap-anywhere text-gi-dark-gray">
      {note}
    </p>
  );

  if (variant === "value") {
    return (
      <div className="flex max-w-full flex-col items-end gap-0.5 text-right">
        <p className="m-0 text-base leading-5 font-bold wrap-anywhere text-gi-primary">
          {content}
        </p>
        {noteLine}
      </div>
    );
  }

  const textColumn = (
    <div className="flex min-w-0 flex-col gap-0.5">
      <p className="m-0 text-sm leading-5 font-bold wrap-anywhere text-gi-primary">
        {content}
      </p>
      {noteLine}
    </div>
  );

  if (variant === "twoLines") {
    return <div className="flex w-45 max-w-full shrink-0">{textColumn}</div>;
  }

  return (
    <div className="flex w-45 max-w-full shrink-0 items-center gap-2">
      <span aria-hidden="true" className="flex shrink-0">
        {props.icon}
      </span>
      {textColumn}
    </div>
  );
};
