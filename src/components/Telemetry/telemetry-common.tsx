"use client";

import {
  CircleQuestionMark,
  Flag as FlagLucide,
  Rabbit,
  Snail,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Focusable, PreviewTrigger } from "react-aria-components";
import { toast } from "sonner";
import { twMerge } from "tailwind-merge";
import { Flag } from "@/components/Flag";
import { Popover } from "@/components/ui/Popover";
import type { DriverDetails, LapDetails } from "@/lib/types";

export const DriverDetailsTile = ({
  DriverDetails,
  LapDetails,
  driver,
  delta,
}: {
  DriverDetails: DriverDetails;
  LapDetails: LapDetails;
  driver: "1" | "2";
  delta?: number;
}) => {
  const [driverDemonym, setDriverDemonym] = useState<string>("");

  useEffect(() => {
    const fetchDemonym = async () => {
      try {
        const response = await fetch(
          `https://api.jolpi.ca/ergast/f1/drivers/${DriverDetails.DriverId}.json`,
        );

        const parsedResponse = await response.json();

        setDriverDemonym(
          parsedResponse.MRData.DriverTable.Drivers[0].nationality,
        );
      } catch (error) {
        console.error(error);
        toast.error("Error fetching Nationality");
      }
    };

    fetchDemonym();
  }, [DriverDetails]);

  const d1 = driver === "1";

  const getFormatedDelta = (d: number) => {
    const formatter = new Intl.NumberFormat("en-US", {
      signDisplay: "always",
    });

    return formatter.format(d);
  };

  return (
    <div
      className={twMerge(
        "flex flex-col items-center text-center flex-1 gap-2 py-5",
        d1 ? "md:text-right md:items-end" : "md:text-left md:items-start",
      )}
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-black text-4xl">{DriverDetails.FullName}</h2>
        <div
          className={twMerge(
            "flex items-center gap-2 not-md:justify-center",
            d1 ? "justify-end" : "justify-start",
          )}
        >
          <Flag demonym={driverDemonym} />
          <p className="text-yellow-500 text-xs">{DriverDetails.TeamName}</p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <LapTime lapDetails={LapDetails} />
        <div className="flex gap-1">
          <TyreCompound
            compound={LapDetails.Compound}
            tyreLife={LapDetails.TyreLife}
            freshTyre={LapDetails.FreshTyre}
          />
          <LapNumber
            lapNumber={LapDetails.LapNumber}
            trackStatus={LapDetails.TrackStatus}
          />
          {delta && (
            <div
              className={twMerge(
                "text-center rounded-full px-2 py-1 text-sm font-black flex-1 text-black",
                delta < 0 ? "bg-green-500" : "bg-yellow-300",
              )}
            >
              {!d1 && <p>{getFormatedDelta(delta)}</p>}
              {d1 && <p>{getFormatedDelta(delta)}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const LapTime = ({ lapDetails }: { lapDetails: LapDetails }) => {
  const lapTimeFormatter = (time: number) => {
    if (time === null || !Number.isFinite(time)) {
      return "--:--.---";
    }

    const minutes = Math.floor(time / 60);
    const remainingSeconds = time % 60;

    return `${minutes}:${remainingSeconds.toFixed(3).padStart(6, "0")}`;
  };

  return (
    <PreviewTrigger>
      <Focusable>
        <button
          type="button"
          className="bg-white w-full flex items-center justify-center px-5 py-3 rounded-full cursor-pointer"
        >
          <p className="font-black text-black text-3xl text-center font-watch">
            {lapTimeFormatter(lapDetails.LapTime)}
          </p>
        </button>
      </Focusable>
      <Popover
        className="flex flex-col gap-1 px-3 py-1.5 font-mono"
        placement="top"
      >
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-4 bg-red-400 rounded-full"></div>
          <p>{`S1: ${lapDetails.Sector1Time}s`}</p>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-4 bg-cyan-400 rounded-full"></div>
          <p>{`S2: ${lapDetails.Sector2Time}s`}</p>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-4 bg-yellow-400 rounded-full"></div>
          <p>{`S3: ${lapDetails.Sector3Time}s`}</p>
        </div>
      </Popover>
    </PreviewTrigger>
  );
};

export const TyreCompound = ({
  compound,
  tyreLife,
  freshTyre,
}: {
  compound: string;
  tyreLife: number;
  freshTyre?: boolean;
}) => {
  const getCompoundStyles = (): string => {
    switch (compound) {
      case "SOFT":
        return "bg-red-700 text-white";

      case "MEDIUM":
        return "bg-amber-400 text-black";

      case "HARD":
        return "bg-white text-black";

      case "INTERMEDIATE":
        return "bg-green-950 text-white";

      case "WET":
        return "bg-blue-950 text-white";

      default:
        return "bg-black border border-white";
    }
  };

  return (
    <PreviewTrigger>
      <Focusable>
        <button
          type="button"
          className={twMerge(
            "cursor-pointer text-center rounded-full px-2 py-1 text-sm font-black",
            getCompoundStyles(),
          )}
        >
          <p>{compound}</p>
        </button>
      </Focusable>
      <Popover className="px-3 py-1.5" placement="bottom">
        <p className="font-mono uppercase text-xs">{"Tyre Life"}</p>
        <p>{freshTyre ? "Fresh Tyre" : `${tyreLife} Laps old`}</p>
      </Popover>
    </PreviewTrigger>
  );
};

export const LapNumber = ({
  lapNumber,
  trackStatus,
}: {
  lapNumber: number;
  trackStatus: string;
}) => {
  const getTrackStatus = () => {
    const iconColor = "#fdfb04";

    switch (trackStatus) {
      case "1":
        return (
          <div className="flex gap-1 items-center">
            <Rabbit size={16} />
            <p>{"Track clear"}</p>
          </div>
        );

      case "2":
        return (
          <div className="flex gap-1 items-center">
            <FlagLucide size={16} fill={iconColor} color={iconColor} />
            <p>{"Yellow flag"}</p>
          </div>
        );

      case "4":
        return (
          <div className="flex gap-1 items-center">
            <Snail size={16} color={iconColor} />
            <p>{"Safety Car"}</p>
          </div>
        );

      case "5":
        return (
          <div className="flex gap-1 items-center">
            <FlagLucide size={16} fill={"#e30803"} color={"#e30803"} />
            <p>{"Red Flag"}</p>
          </div>
        );

      case "6":
        return (
          <div className="flex gap-1 items-center">
            <Snail size={16} color={iconColor} />
            <p>{"Virtual Safety Car deployed"}</p>
          </div>
        );

      case "7":
        return (
          <div className="flex gap-1 items-center">
            <Snail size={16} color={iconColor} />
            <p>{"Virtual Safety Car ending"}</p>
          </div>
        );

      default:
        return (
          <div className="flex gap-1 items-center">
            <CircleQuestionMark size={16} />
            <p>{"Unknown"}</p>
          </div>
        );
    }
  };

  return (
    <PreviewTrigger>
      <Focusable>
        <button
          type="button"
          className="cursor-pointer text-center rounded-full px-2 py-1 text-sm font-black flex-1 text-black bg-fuchsia-200"
        >
          {`Lap ${lapNumber}`}
        </button>
      </Focusable>
      <Popover className="px-3 py-1.5" placement="bottom">
        <p className="font-mono uppercase text-xs">{"Track Status"}</p>
        {getTrackStatus()}
      </Popover>
    </PreviewTrigger>
  );
};
