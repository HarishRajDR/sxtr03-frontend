import { Circle, CircleDashed } from "lucide-react";
import {
  createHorizontalChart,
  type TooltipContentProps,
  Line as unTypedLine,
  Tooltip as unTypedTooltip,
  XAxis as unTypedXAxis,
  YAxis as unTypedYAxis,
} from "recharts";
import type { TelemetryData } from "@/lib/types";

const TypedCharts = createHorizontalChart<TelemetryData, string, number>()({
  unTypedXAxis,
  unTypedYAxis,
  unTypedLine,
  unTypedTooltip,
});

type AdditionalTooltipProps = {
  driver1Abbreviation: string;
  driver2Abbreviation: string;
};

export const CustomTooltipContent = ({
  payload,
  driver1Abbreviation,
  driver2Abbreviation,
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

  return (
    <div className="flex flex-col text-xs justify-center gap-1 bg-zinc-900 p-3 font-mono text-left rounded-2xl border border-zinc-800 shadow">
      <p>{formatName(`${d1.name}`)}</p>
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <Circle fill={d1.color} color={d1.color} size={12} />
          <p>{driver1Abbreviation}</p>
          <p>{`${d1.value} ${d1.unit}`}</p>
        </div>
        {d2 && (
          <div className="flex items-center justify-between gap-2">
            <Circle color={d1.color} size={12} />
            <p>{driver2Abbreviation}</p>
            <p>{`${d2.value} ${d1.unit}`}</p>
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
} = TypedCharts;
