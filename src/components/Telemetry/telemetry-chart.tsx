"use client";

import { Circle, Share2, SlidersHorizontal, ZoomOut } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { DialogTrigger } from "react-aria-components";
import {
  CartesianGrid,
  Label as ChartLabel,
  type CurveType,
  type EasingInput,
  type Margin,
  type MouseHandlerDataParam,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/Button";
import {
  CustomTooltipContent,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceLine,
  Tooltip,
  XAxis,
  YAxis,
} from "@/components/ui/charts/chart";
import type {
  AxisDomain,
  ChartProps,
  ZoomAndHighlightState,
} from "@/components/ui/charts/chart-types";
import { Label } from "@/components/ui/Field";
import { Popover } from "@/components/ui/Popover";
import { Radio, RadioGroup } from "@/components/ui/RadioGroup";
import { Separator } from "@/components/ui/Separator";
import { Switch } from "@/components/ui/Switch";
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

// Params
const TELEMETRY_PARAMS: Array<ChartProps["dataKey"]> = [
  "Speed",
  "RPM",
  "Throttle",
  "Brake",
  "nGear",
  "DRS",
];

// Shared zoom state: ONLY the x-range and the drag highlight.
// Every chart reads this, so zooming/highlighting on one syncs all of them.
// Y-domains are intentionally NOT shared; each chart owns its own.
const initialState: ZoomAndHighlightState = {
  left: "dataMin",
  right: "dataMax",
  refAreaLeft: undefined,
  refAreaRight: undefined,
  animation: true,
};

// Channels with a natural scale never rescale when zooming.
const FIXED_Y_DOMAINS: Partial<Record<string, AxisDomain>> = {
  Throttle: [-10, 110],
  Brake: [-0.125, 1.125],
  nGear: [-0.5, 8.5],
};

// Fit a y-domain to the values visible inside [from, to] for ONE channel.
function getYDomain(
  data: TelemetryData[],
  dataKey: ChartProps["dataKey"],
  from: number,
  to: number,
): AxisDomain {
  const values = data
    .filter((point) => {
      const distance = point.d1Distance;
      return distance !== null && distance >= from && distance <= to;
    })
    .flatMap((point) => [point[`d1${dataKey}`], point[`d2${dataKey}`] ?? null])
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
}

function TelemetryChart({
  telemetryData,
  driver1Abbreviation,
  driver2Abbreviation,
  cornerData,
}: TelemetryChartProps) {
  const [zoomGraph, setZoomGraph] =
    useState<ZoomAndHighlightState>(initialState);

  const zoomOut = useCallback(() => {
    setZoomGraph(initialState);
  }, []);

  const isZoomed =
    zoomGraph.left !== "dataMin" || zoomGraph.right !== "dataMax";

  const [show, setShow] = useState<Record<ChartProps["dataKey"], boolean>>({
    Speed: true,
    RPM: true,
    Throttle: true,
    Brake: true,
    nGear: true,
    DRS: true,
  });

  const [showCorner, setShowCorner] = useState<boolean>(true);

  const [tooltipBehaviour, setTooltipBehaviour] =
    useState<ChartProps["tooltipBehaviour"]>("one");

  const onChangeHandler = (value: string) => {
    if (
      value === "normal" ||
      value === "sync" ||
      value === "one" ||
      value === "disable"
    ) {
      setTooltipBehaviour(value);
    }
  };

  const year = Number(useSearchParams().get("year"));

  return (
    <article className="w-full max-w-270 flex flex-col items-center justify-center bg-zinc-950 border border-zinc-900 p-4 rounded-2xl select-none">
      <div className="w-full flex justify-between mb-3 gap-1">
        <div className="flex gap-2 font-mono text-sm bg-neutral-900 px-3 rounded-xl">
          <div className="flex items-center gap-1">
            <Circle fill={"#ffffff"} color={"#ffffff"} size={12} />
            <p>{driver1Abbreviation}</p>
          </div>
          {driver2Abbreviation && (
            <div className="flex items-center gap-1">
              <Circle color={"#ffffff"} size={12} />
              <p>{driver2Abbreviation}</p>
            </div>
          )}
        </div>
        <div className="flex gap-1">
          <Button
            type="button"
            onClick={zoomOut}
            isDisabled={!isZoomed}
            variant="secondary"
            aria-label="Zoom Out the chart"
          >
            <ZoomOut size={16} strokeWidth={3} />
          </Button>
          <DialogTrigger>
            <Button
              type="button"
              variant="secondary"
              aria-label="Chart Settings"
              aria-details="Change visibility of various parameters and the behabiour of chart tooltips"
            >
              <SlidersHorizontal size={16} strokeWidth={3} />
            </Button>
            <Popover className="flex flex-col gap-2 p-4">
              <div className="flex flex-col gap-1">
                <p className="font-mono uppercase text-xs">
                  {"Toggle visibility"}
                </p>
                {TELEMETRY_PARAMS.map((item) => (
                  <Switch
                    key={item}
                    isSelected={show[item]}
                    onChange={(isSelected) => {
                      setShow((prev) => ({ ...prev, [item]: isSelected }));
                    }}
                    isDisabled={item === "DRS" && year >= 2026}
                  >
                    {item}
                  </Switch>
                ))}
                <Switch
                  isSelected={showCorner}
                  onChange={setShowCorner}
                  isDisabled={cornerData.length === 0}
                >
                  {cornerData.length === 0
                    ? "Corner data not avalilable"
                    : "Corners"}
                </Switch>
              </div>
              <Separator />
              <RadioGroup value={tooltipBehaviour} onChange={onChangeHandler}>
                <Label className="font-mono uppercase text-xs">
                  {"Tooltip Behaviour"}
                </Label>
                <Radio value="one">{"Display all values"}</Radio>
                <Radio value="normal">{"Separate tooltip"}</Radio>
                <Radio value="sync">{"Sync tooltips"}</Radio>
                <Radio value="disable">{"Disable tooltips"}</Radio>
              </RadioGroup>
            </Popover>
          </DialogTrigger>
          <Button
            type="button"
            variant="secondary"
            onClick={() =>
              navigator.clipboard.writeText(window.location.toString())
            }
            aria-label="Share button"
          >
            <Share2 size={16} strokeWidth={3} />
          </Button>
        </div>
      </div>
      {TELEMETRY_PARAMS.map((dataKey) => {
        return (
          show[dataKey] && (
            <Chart
              key={dataKey}
              dataKey={dataKey}
              telemetryData={telemetryData}
              cornerData={cornerData}
              driver1Abbreviation={driver1Abbreviation}
              driver2Abbreviation={driver2Abbreviation}
              zoomGraph={zoomGraph}
              setZoomGraph={setZoomGraph}
              tooltipBehaviour={tooltipBehaviour}
              showCorner={showCorner}
              year={year}
            />
          )
        );
      })}
    </article>
  );
}

const Chart = ({
  dataKey,
  telemetryData,
  cornerData,
  driver1Abbreviation,
  driver2Abbreviation,
  zoomGraph,
  tooltipBehaviour,
  showCorner,
  year,
  setZoomGraph,
}: ChartProps) => {
  const maxDistance = Math.max(
    ...telemetryData.map((p) => p.d1Distance || 0),
    ...telemetryData.map((p) => p.d2Distance || 0),
  );

  const distanceTicks = Array.from(
    { length: Math.floor(maxDistance / 500) + 1 },
    (_, i) => i * 500,
  );

  const margin: Partial<Margin> = {
    top: 0,
    right: 10,
    bottom: 0,
    left: -10,
  };

  const cursor = "crosshair";

  /* Animation easing In Out Circ */
  const animationConfiguration: animationConfiguration = {
    easing: "cubic-bezier(0.85, 0.09, 0.15, 0.91)",
    duration: 750,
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
  const axisFontSize = 14;
  const cartesianGridStroke = "#18181b";

  // Zoom and Highlight Stuff
  const { left, right, refAreaLeft, refAreaRight } = zoomGraph;

  const isZoomed = left !== "dataMin" || right !== "dataMax";

  // Only writes the shared x-range. Every chart picks it up.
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

      return {
        ...prev,
        refAreaLeft: undefined,
        refAreaRight: undefined,
        left: refAreaLeft,
        right: refAreaRight,
        animation: true,
      };
    });
  }, [setZoomGraph]);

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

  // Each chart computes its OWN y-domain from the shared x-range.
  const yDomain = useMemo<AxisDomain | undefined>(() => {
    const fixed = FIXED_Y_DOMAINS[dataKey];
    if (fixed) return fixed; // Throttle / Brake / nGear / DRS never rescale
    if (!isZoomed) return undefined; // Speed, unzoomed: let recharts auto-fit
    return getYDomain(telemetryData, dataKey, Number(left), Number(right));
  }, [dataKey, isZoomed, left, right, telemetryData]);

  // dataKeys
  const getColor = () => {
    switch (dataKey) {
      case "Speed":
        return "#fdfb04";

      case "RPM":
        return "#00ff73";

      case "nGear":
        return "#2093a9";

      case "Throttle":
        return "#e46812";

      case "Brake":
        return "#e30803";

      case "DRS":
        return "#ec377d";

      default:
        return "#ffffff";
    }
  };

  const getUnit = () => {
    switch (dataKey) {
      case "Speed":
        return "Km/h";

      case "Throttle":
        return "%";

      default:
        return "";
    }
  };

  const getChartType = (): CurveType => {
    switch (dataKey) {
      case "Speed":
      case "Throttle":
      case "RPM":
        return "basis";

      case "Brake":
      case "nGear":
      case "DRS":
        return "step";

      default:
        return "basis";
    }
  };

  const getYAxisTicks = (): string[] | number[] | undefined => {
    switch (dataKey) {
      case "Speed":
        return [0, 50, 100, 150, 200, 250, 300, 350];

      case "Throttle":
        return [0, 50, 100];

      case "nGear":
        return [0, 1, 2, 3, 4, 5, 6, 7, 8];

      case "Brake":
        return [0, 1];
    }
  };

  const getHeight = (): number => {
    switch (dataKey) {
      case "Throttle":
      case "Brake":
      case "DRS":
        return 200;

      default:
        return 250;
    }
  };

  const RPMFormatter = new Intl.NumberFormat("en-US", {
    notation: "compact",
    compactDisplay: "short",
  });

  if (year >= 2026 && dataKey === "DRS") {
    return (
      <p className="italic text-xs mt-4 mb-1">
        {"Note: DRS Data not avalilable for 2026 season onwards"}
      </p>
    );
  }

  return (
    <ResponsiveContainer height={getHeight()}>
      <LineChart
        data={telemetryData}
        responsive
        margin={margin}
        cursor={cursor}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={zoom}
        syncId={tooltipBehaviour === "sync" ? "sync-id" : undefined}
      >
        <ChartLabel
          position={"insideBottomLeft"}
          offset={10}
          fontFamily={axisFontFamily}
          fill={getColor()}
          fontSize={12}
        >
          {`${dataKey} ${getUnit()}`}
        </ChartLabel>
        <Line
          dataKey={`d1${dataKey}`}
          dot={false}
          type={getChartType()}
          activeDot={{
            ...dotConfiguration,
            stroke: getColor(),
            fill: getColor(),
          }}
          stroke={getColor()}
          strokeWidth={strokeConfiguration.width}
          animationEasing={animationConfiguration.easing}
          animationDuration={animationConfiguration.duration}
          unit={getUnit()}
        />
        <Line
          dataKey={`d2${dataKey}`}
          dot={false}
          type={getChartType()}
          activeDot={{
            ...dotConfiguration,
            stroke: getColor(),
            fill: "#18181b",
          }}
          stroke={getColor()}
          strokeWidth={strokeConfiguration.width}
          strokeDasharray={strokeConfiguration.dasharray}
          animationEasing={animationConfiguration.easing}
          animationDuration={animationConfiguration.duration}
          unit={getUnit()}
        />
        <CartesianGrid stroke={cartesianGridStroke} />
        <XAxis
          stroke={axisStroke}
          dataKey={"d1Distance"}
          type="number"
          ticks={isZoomed ? undefined : distanceTicks}
          axisLine={false}
          tickLine={false}
          fontSize={axisFontSize}
          fontFamily={axisFontFamily}
          domain={isZoomed ? [left, right] : undefined}
          allowDataOverflow={isZoomed}
          hide={dataKey !== "Speed" && dataKey !== "DRS"}
          orientation={dataKey === "Speed" ? "top" : "bottom"}
        />
        <YAxis
          stroke={axisStroke}
          type={dataKey !== "DRS" ? "number" : "category"}
          // Zoomed Speed uses auto ticks; fixed channels keep their custom ticks.
          ticks={isZoomed && dataKey === "Speed" ? undefined : getYAxisTicks()}
          tickFormatter={
            dataKey === "Brake"
              ? (value) => (value === 1 ? "ON" : "OFF")
              : dataKey === "nGear"
                ? (value) => (value === 0 ? "N" : value)
                : dataKey === "RPM"
                  ? (value) => RPMFormatter.format(value)
                  : dataKey === "Throttle"
                    ? (value) => `${value}%`
                    : undefined
          }
          axisLine={false}
          tickLine={false}
          fontSize={axisFontSize}
          fontFamily={axisFontFamily}
          domain={yDomain}
          allowDataOverflow={yDomain !== undefined}
          padding={{ bottom: 25, top: 25 }}
          reversed={dataKey === "DRS"} // For some reason, the OFF in DRS is always on top.
        />
        {tooltipBehaviour !== "disable" && (
          <Tooltip
            content={(props) => (
              <CustomTooltipContent
                {...props}
                driver1Abbreviation={driver1Abbreviation}
                driver2Abbreviation={driver2Abbreviation || ""}
                oneBigTooltip={tooltipBehaviour === "one"}
                year={year}
              />
            )}
            cursor={{
              stroke: `${getColor()}73`,
              strokeWidth: 1,
              strokeDasharray: "4 4",
            }}
          />
        )}

        {showCorner &&
          cornerData.length !== 0 &&
          cornerData.map((corner) => (
            <ReferenceLine
              key={corner.Number}
              x={corner.Distance}
              stroke={"#555555"}
              strokeDasharray={strokeConfiguration.dasharray}
              label={{
                value: `${corner.Number}${corner.Letter}`,
                position: "insideTop",
                fontFamily: axisFontFamily,
                fontSize: 12,
                background: {
                  fill: "#111111",
                },
              }}
            />
          ))}

        {/* Highlight selected region (shared state, so it shows on every chart) */}
        {refAreaLeft !== undefined && refAreaRight !== undefined ? (
          <ReferenceArea
            x1={refAreaLeft}
            x2={refAreaRight}
            strokeOpacity={0.3}
            stroke={getColor()}
            fill={getColor()}
            fillOpacity={0.15}
          />
        ) : null}
      </LineChart>
    </ResponsiveContainer>
  );
};

export default TelemetryChart;
