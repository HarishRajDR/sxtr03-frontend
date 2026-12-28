"use client";

import { Circle } from "lucide-react";
import {
  createHorizontalChart,
  type TooltipContentProps,
  Line as unTypedLine,
  ReferenceArea as unTypedReferenceArea,
  ReferenceLine as unTypedReferenceLine,
  Tooltip as unTypedTooltip,
  XAxis as unTypedXAxis,
  YAxis as unTypedYAxis,
} from "recharts";
import type { TelemetryData } from "@/lib/types";
import type { AdditionalTooltipProps } from "./chart-types";

const TypedCharts = createHorizontalChart<TelemetryData, string, number>()({
  unTypedXAxis,
  unTypedYAxis,
  unTypedLine,
  unTypedTooltip,
  unTypedReferenceLine,
  unTypedReferenceArea,
});

export const CustomTooltipContent = ({
  payload,
  driver1Abbreviation,
  driver2Abbreviation,
  oneBigTooltip,
  year,
}: TooltipContentProps & AdditionalTooltipProps) => {
  if (payload.length === 0) {
    return <div></div>;
  }

  const formatName = (name: string): string => {
    if (name) {
      return name.split("d1").join("");
    }

    return "";
  };

  const d1 = payload[0];
  const d2 = payload[1];

  if (oneBigTooltip) {
    const PARAM_KEYS = [
      "Speed",
      "RPM",
      "Throttle",
      "Brake",
      "nGear",
      "DRS",
    ] as const;
    const all_values = d1.payload as TelemetryData;

    const colors: Record<(typeof PARAM_KEYS)[number], string> = {
      Speed: "#fdfb04",
      RPM: "#00ff73",
      nGear: "#2093a9",
      Throttle: "#e46812",
      Brake: "#e30803",
      DRS: "#ec377d",
    };

    const unit = {
      Speed: " Km/h",
      Throttle: "%",
      RPM: "",
      nGear: "",
      Brake: "",
      DRS: "",
    };

    return (
      <div className="grid grid-row-2 grid-cols-3 text-xs justify-center gap-5 bg-zinc-900 p-3 font-mono text-left rounded-2xl border border-zinc-800 shadow">
        {PARAM_KEYS.map((param) => {
          if (year >= 2026 && param === "DRS") {
            return null;
          }

          return (
            <div key={param}>
              <p>{formatName(`${param}`)}</p>
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-start gap-2 flex-1">
                  <Circle
                    fill={colors[param]}
                    color={colors[param]}
                    size={12}
                  />
                  <p>{driver1Abbreviation}</p>
                  <p>{`${all_values[`d1${param}`]}${unit[param]}`}</p>
                </div>
                {d2 && (
                  <div className="flex items-center justify-start gap-2 flex-1">
                    <Circle color={colors[param]} size={12} />
                    <p>{driver2Abbreviation}</p>
                    <p>{`${all_values[`d2${param}`]}${unit[param]}`}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-col text-xs justify-center gap-1 bg-zinc-900 p-3 font-mono text-left rounded-2xl border border-zinc-800 shadow">
      <p>{formatName(`${d1.name}`)}</p>
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <Circle fill={d1.color} color={d1.color} size={12} />
          <p>{driver1Abbreviation}</p>
          <p>{`${d1.value}${d1.unit}`}</p>
        </div>
        {d2 && (
          <div className="flex items-center justify-between gap-2">
            <Circle color={d1.color} size={12} />
            <p>{driver2Abbreviation}</p>
            <p>{`${d2.value}${d1.unit}`}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export const {
  LineChart,
  unTypedXAxis: XAxis,
  unTypedYAxis: YAxis,
  unTypedLine: Line,
  unTypedTooltip: Tooltip,
  unTypedReferenceArea: ReferenceArea,
  unTypedReferenceLine: ReferenceLine,
} = TypedCharts;
