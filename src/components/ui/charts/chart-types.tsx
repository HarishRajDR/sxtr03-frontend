import type { Dispatch, SetStateAction } from "react";
import type { TelemetryData } from "@/lib/types";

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

export type ChartProps = {
  telemetryData: TelemetryData[];
  driver1Abbreviation: string;
  driver2Abbreviation?: string;
  zoomGraph: ZoomAndHighlightState;
  setZoomGraph: Dispatch<SetStateAction<ZoomAndHighlightState>>;
};

export type AxisDomain = [string | number, string | number];
