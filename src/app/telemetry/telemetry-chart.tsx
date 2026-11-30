import {
  CartesianGrid,
  type EasingInput,
  type Margin,
  ResponsiveContainer,
} from "recharts";
import {
  CustomTooltipContent,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "@/components/ui/charts/chart";
import type { CornerData, TelemetryData } from "@/lib/types";

type TelemetryChartProps = {
  telemetryData: TelemetryData[];
  cornerData: CornerData[];
  driver1Abbreviation: string;
  driver2Abbreviation?: string;
};

type animationConfiguration = {
  easing: EasingInput;
  duration: number;
};

function TelemetryChart({
  cornerData,
  telemetryData,
  driver1Abbreviation,
  driver2Abbreviation,
}: TelemetryChartProps) {
  const maxDistance = Math.max(
    ...telemetryData.map((p) => p.d1Distance || 0),
    ...telemetryData.map((p) => p.d2Distance || 0),
  );

  const ticks = Array.from(
    { length: Math.floor(maxDistance / 500) + 1 },
    (_, i) => i * 500,
  );

  const colors = {
    Speed: "#fdfb04",
    nGear: "#2093a9",
    Throttle: "#e46812",
    Brake: "#e30803",
    DRS: "#ec377d",
  };

  const margin: Partial<Margin> = { top: 0, right: 0, bottom: 0, left: 0 };
  const cursor = "crosshair";

  /* Animation easing In Out Circ */
  const animationConfiguration: animationConfiguration = {
    easing: "cubic-bezier(0.85, 0.09, 0.15, 0.91)",
    duration: 2000,
  };

  const dotConfiguration = {
    r: 4,
    strokeWidth: 2,
  };

  const strokeConfiguration = {
    width: 2,
    dasharray: "5 5",
  };

  const axisStroke = "#ffffff";
  const axisFontFamily = "JetBrains Mono";
  const cartesianGridStroke = "#18181b";

  return (
    <article className="w-full max-w-270 flex flex-col items-center justify-center bg-zinc-950 border border-zinc-900 p-4 rounded-2xl">
      <ResponsiveContainer height={200}>
        {/* Speed */}
        <LineChart
          data={telemetryData}
          responsive
          margin={margin}
          cursor={cursor}
        >
          <Line
            dataKey={"d1Speed"}
            dot={false}
            type={"basis"}
            activeDot={{
              ...dotConfiguration,
              stroke: colors.Speed,
              fill: colors.Speed,
            }}
            stroke={colors.Speed}
            strokeWidth={strokeConfiguration.width}
            animationEasing={animationConfiguration.easing}
            animationDuration={animationConfiguration.duration}
            unit={"Km/h"}
          />
          <Line
            dataKey={"d2Speed"}
            dot={false}
            type={"basis"}
            activeDot={{
              ...dotConfiguration,
              stroke: colors.Speed,
              fill: "#18181b",
            }}
            stroke={colors.Speed}
            strokeWidth={strokeConfiguration.width}
            strokeDasharray={strokeConfiguration.dasharray}
            animationEasing={animationConfiguration.easing}
            animationDuration={animationConfiguration.duration}
          />
          <CartesianGrid stroke={cartesianGridStroke} />
          <XAxis
            stroke={axisStroke}
            dataKey={"d1Distance"}
            type="number"
            ticks={ticks}
            axisLine={false}
            tickLine={false}
            fontFamily={axisFontFamily}
          />
          <YAxis
            stroke={axisStroke}
            dataKey={"Speed"}
            type="number"
            ticks={[0, 50, 100, 150, 200, 250, 300, 350]}
            axisLine={false}
            tickLine={false}
            fontFamily={axisFontFamily}
          />
          <Tooltip
            content={(props) => (
              <CustomTooltipContent
                {...props}
                driver1Abbreviation={driver1Abbreviation}
                driver2Abbreviation={driver2Abbreviation || ""}
              />
            )}
            cursor={{
              stroke: `${colors.Speed}73`,
              strokeWidth: 1,
              strokeDasharray: "4 4",
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </article>
  );
}

export default TelemetryChart;
