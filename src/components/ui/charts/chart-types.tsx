export type AdditionalTooltipProps = {
  driver1Abbreviation: string;
  driver2Abbreviation: string;
};

export type ZoomAndHighlightState = {
  left: string | number;
  right: string | number;
  refAreaLeft: string | number | undefined;
  refAreaRight: string | number | undefined;
  top: string | number;
  bottom: string | number;
  top2: string | number;
  bottom2: string | number;
  animation: boolean;
};

export type AxisDomain = [string | number, string | number];
