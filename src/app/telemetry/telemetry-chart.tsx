"use client";

import { ZoomOut } from "lucide-react";
import { useCallback, useState } from "react";
import {
  CartesianGrid,
  type EasingInput,
  type Margin,
  type MouseHandlerDataParam,
  ReferenceArea,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/Button";
import {
  CustomTooltipContent,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "@/components/ui/charts/chart";
import type {
  AxisDomain,
  ChartProps,
  ZoomAndHighlightState,
} from "@/components/ui/charts/chart-types";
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

// zoom initial state
const initialState: ZoomAndHighlightState = {
  left: "dataMin",
  right: "dataMax",
  refAreaLeft: undefined,
  refAreaRight: undefined,
  top: "dataMax+1",
  bottom: "dataMin-1",
  top2: "dataMax+20",
  bottom2: "dataMin-20",
  animation: true,
};

const getYDomain = (
  data: TelemetryData[],
  from: number,
  to: number,
): AxisDomain => {
  const values = data
    .filter((point) => {
      const distance = point.d1Distance;
      return distance !== null && distance >= from && distance <= to;
    })
    .flatMap((point) => [point.d1Speed, point.d2Speed ?? null])
    .filter(
      (value): value is number => value !== null && Number.isFinite(value),
    );

  if (values.length === 0) {
    return [0, 350];
  }

  const min = Math.min(...values);
  const max = Math.max(...values);
  const padding = Math.max((max - min) * 0.1, 5);

  return [Math.max(0, Math.floor(min - padding)), Math.ceil(max + padding)];
};

function TelemetryChart({
  cornerData,
  telemetryData,
  driver1Abbreviation,
  driver2Abbreviation,
}: TelemetryChartProps) {
  const [zoomGraph, setZoomGraph] =
    useState<ZoomAndHighlightState>(initialState);

  const zoomOut = useCallback(() => {
    setZoomGraph(initialState);
  }, []);

  const isZoomed =
    zoomGraph.left !== "dataMin" || zoomGraph.right !== "dataMax";

  return (
    <article className="w-full max-w-270 flex flex-col items-center justify-center bg-zinc-950 border border-zinc-900 p-4 rounded-2xl select-none">
      <div className="w-full flex justify-end mb-3">
        <Button
          type="button"
          onClick={zoomOut}
          isDisabled={!isZoomed}
          variant="quiet"
        >
          <ZoomOut size={16} strokeWidth={3} />
        </Button>
      </div>
      <Chart
        telemetryData={telemetryData}
        driver1Abbreviation={driver1Abbreviation}
        driver2Abbreviation={driver2Abbreviation}
        zoomGraph={zoomGraph}
        setZoomGraph={setZoomGraph}
      />
    </article>
  );
}

const Chart = ({
  telemetryData,
  driver1Abbreviation,
  driver2Abbreviation,
  zoomGraph,
  setZoomGraph,
}: ChartProps) => {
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

  // Zoom and Highlight Stuff
  const zoom = useCallback(() => {
    setZoomGraph((prev) => {
      let { refAreaLeft, refAreaRight } = prev;

      if (
        refAreaLeft === undefined ||
        refAreaRight === undefined ||
        refAreaLeft === refAreaRight
      ) {
        return {
          ...prev,
          refAreaLeft: undefined,
          refAreaRight: undefined,
        };
      }

      if (refAreaLeft > refAreaRight) {
        [refAreaLeft, refAreaRight] = [refAreaRight, refAreaLeft];
      }

      const [top, bottom] = getYDomain(
        telemetryData,
        Number(refAreaLeft),
        Number(refAreaRight),
      );

      return {
        ...prev,
        refAreaLeft: undefined,
        refAreaRight: undefined,
        left: refAreaLeft,
        right: refAreaRight,
        bottom,
        top,
        animation: true,
      };
    });
  }, [telemetryData, setZoomGraph]);

  const handleMouseDown = useCallback(
    (event: MouseHandlerDataParam) => {
      if (event.activeLabel == null) return;

      setZoomGraph((prev) => ({
        ...prev,
        refAreaLeft: Number(event.activeLabel),
        refAreaRight: undefined,
      }));
    },
    [setZoomGraph],
  );

  const handleMouseMove = useCallback(
    (event: MouseHandlerDataParam) => {
      if (event.activeLabel == null) return;

      setZoomGraph((prev) => {
        if (prev.refAreaLeft === undefined) return prev;

        return {
          ...prev,
          refAreaRight: Number(event.activeLabel),
        };
      });
    },
    [setZoomGraph],
  );

  const { left, right, top, bottom, refAreaLeft, refAreaRight } = zoomGraph;

  const isZoomed = left !== "dataMin" || right !== "dataMax";

  return (
    <ResponsiveContainer height={200}>
      <LineChart
        data={telemetryData}
        responsive
        margin={margin}
        cursor={cursor}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={zoom}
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
          animationDuration={isZoomed ? 500 : animationConfiguration.duration}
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
          animationDuration={isZoomed ? 500 : animationConfiguration.duration}
        />
        <CartesianGrid stroke={cartesianGridStroke} />
        <XAxis
          stroke={axisStroke}
          dataKey={"d1Distance"}
          type="number"
          ticks={isZoomed ? undefined : ticks}
          axisLine={false}
          tickLine={false}
          fontFamily={axisFontFamily}
          domain={isZoomed ? [left, right] : undefined}
          allowDataOverflow={isZoomed}
        />
        <YAxis
          stroke={axisStroke}
          type="number"
          ticks={isZoomed ? undefined : [0, 50, 100, 150, 200, 250, 300, 350]}
          axisLine={false}
          tickLine={false}
          fontFamily={axisFontFamily}
          domain={isZoomed ? [top, bottom] : undefined}
          allowDataOverflow={isZoomed}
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

        {/* Highlight selected region */}

        {refAreaLeft !== undefined && refAreaRight !== undefined ? (
          <ReferenceArea
            x1={refAreaLeft}
            x2={refAreaRight}
            strokeOpacity={0.3}
            stroke={colors.Speed}
            fill={colors.Speed}
            fillOpacity={0.15}
          />
        ) : null}
      </LineChart>
    </ResponsiveContainer>
  );
};

export default TelemetryChart;
