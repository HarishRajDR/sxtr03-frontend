import type { Dispatch, SetStateAction } from "react";
import type { CornerData, TelemetryData } from "@/lib/types";

export type AdditionalTooltipProps = {
  driver1Abbreviation: string;
  driver2Abbreviation: string;
  oneBigTooltip: boolean;
  year: number;
};

export type ZoomAndHighlightState = {
  left: string | number;
  right: string | number;
  refAreaLeft: string | number | undefined;
  refAreaRight: string | number | undefined;
  animation: boolean;
};

export type ChartProps = {
  telemetryData: TelemetryData[];
  cornerData: CornerData[];
  driver1Abbreviation: string;
  driver2Abbreviation?: string;
  zoomGraph: ZoomAndHighlightState;
  setZoomGraph: Dispatch<SetStateAction<ZoomAndHighlightState>>;
  dataKey: "RPM" | "Speed" | "nGear" | "Throttle" | "Brake" | "DRS";
  tooltipBehaviour: "normal" | "sync" | "one" | "disable";
  showCorner: boolean;
  year: number;
};

export type AxisDomain = [string | number, string | number];
