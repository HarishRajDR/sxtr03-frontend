import { useEffect, useState } from "react";
import { Focusable, PreviewTrigger } from "react-aria-components";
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
        console.log(parsedResponse.MRData.DriverTable.Drivers[0].nationality);
      } catch (error) {
        console.error(error);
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
      <div>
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
          <div className="text-center rounded-full px-2 py-1 text-sm font-black flex-1 text-black bg-fuchsia-200">
            {`Lap ${LapDetails.LapNumber}`}
          </div>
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
        <div className="bg-white w-full flex items-center justify-center px-5 py-3 rounded-full cursor-pointer">
          <p className="font-black text-black text-3xl text-center font-watch">
            {lapTimeFormatter(lapDetails.LapTime)}
          </p>
        </div>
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
        <div
          className={twMerge(
            "cursor-pointer text-center rounded-full px-2 py-1 text-sm font-black",
            getCompoundStyles(),
          )}
          role="tooltip"
        >
          <p>{compound}</p>
        </div>
      </Focusable>
      <Popover className="px-3 py-1.5" placement="bottom">
        {freshTyre ? "Fresh Tyre" : `Tyre Life: ${tyreLife} Laps old`}
      </Popover>
    </PreviewTrigger>
  );
};
