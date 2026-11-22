import type { CornerData, TelemetryData } from "@/lib/types";

type TelemetryChartProps = {
  telemetryData: TelemetryData[];
  cornerData: CornerData[];
};

function TelemetryChart({ cornerData, telemetryData }: TelemetryChartProps) {
  return <div>telemetry-chart</div>;
}

export default TelemetryChart;
