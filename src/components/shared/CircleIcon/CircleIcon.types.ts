export type CircleIconForcedColor = "link" | "button" | "text";

export type CircleIconProps = {
  iconUrl: string;
  forcedColor?: CircleIconForcedColor;
  testId?: string;
};
