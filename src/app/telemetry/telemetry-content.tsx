"use client";

import { X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import Loading from "@/components/Loading";
import { Button } from "@/components/ui/Button";
import { Separator } from "@/components/ui/Separator";
import type {
  CornerData,
  DriverDetails,
  EventDetails,
  LapDetails,
  TelemetryData,
} from "@/lib/types";

const API_URL = process.env.NEXT_PUBLIC_SXTR03_BACKEND_API_URL;

function TelemetryContent() {
  const [cornerData, setCornerData] = useState<CornerData[] | null>(null);
  const [eventDetails, setEventDetails] = useState<EventDetails | null>(null);
  const [telemetryData, setTelemetryData] = useState<TelemetryData[] | null>(
    null,
  );
  const [driver1Details, setDriver1Details] = useState<DriverDetails | null>(
    null,
  );
  const [driver1LapDetails, setDriver1LapDetails] = useState<LapDetails | null>(
    null,
  );
  const [driver2Details, setDriver2Details] = useState<DriverDetails | null>(
    null,
  );
  const [driver2LapDetails, setDriver2LapDetails] = useState<LapDetails | null>(
    null,
  );

  const router = useRouter();

  const [loading, setLoading] = useState<boolean>(true);

  const params = useSearchParams();
  const query = params.toString();
  const session = params.get("session");
  const mode = params.get("mode") || "comparision-mode";

  useEffect(() => {
    const fetchTelemetry = async () => {
      try {
        const response = await fetch(`${API_URL}/telemetry?${query}`);

        const json = await response.json();

        setEventDetails(json.EventDetails);
        setCornerData(json.CornerData);
        setTelemetryData(json.TelemetryData);

        setDriver1Details(json.Driver1Details);
        setDriver1LapDetails(json.Driver1LapDetails);

        setDriver2Details(json.Driver2Details);
        setDriver2LapDetails(json.Driver2LapDetails);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchTelemetry();
  }, [query]);

  if (loading) {
    return (
      <div className="w-full h-[calc(100dvh-3.5rem)] flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  if (
    mode === "comparison-mode" &&
    eventDetails &&
    telemetryData &&
    driver1Details &&
    driver1LapDetails &&
    driver2Details &&
    driver2LapDetails
  ) {
    return (
      <section className="w-full flex flex-col items-center justify-center px-3.5 mt-3.5">
        <div className="w-full flex flex-col max-w-270 gap-4">
          <div className="flex w-full justify-between items-center">
            <div className="flex flex-col">
              <h1 className="font-bold">{`${eventDetails.EventName}, ${session}`}</h1>
              <p className="text-yellow-500 text-xs">{`${eventDetails.Location}, ${eventDetails.Country}`}</p>
            </div>

            <Button variant="secondary" onPress={() => router.push("/")}>
              <X size={16} />
              <span>{"Exit"}</span>
            </Button>
          </div>

          <article className="flex flex-col gap-6 items-center justify-center md:flex-row w-full bg-black border border-zinc-900 p-4 rounded-2xl">
            <DriverDetailsTile
              DriverDetails={driver1Details}
              LapDetails={driver1LapDetails}
              driver="1"
            />

            <div className="flex md:flex-col items-center gap-2 not-md:w-full">
              <Separator orientation="vertical" className="not-md:hidden" />
              <Separator className="md:hidden" />
              <span className="font-mono">{"VS"}</span>
              <Separator orientation="vertical" className="not-md:hidden" />
              <Separator className="md:hidden" />
            </div>

            <DriverDetailsTile
              DriverDetails={driver2Details}
              LapDetails={driver2LapDetails}
              driver="2"
            />
          </article>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full flex flex-col items-center justify-center px-3.5 mt-3.5">
      <h2>{"Missing Values"}</h2>
    </section>
  );
}

const DriverDetailsTile = ({
  DriverDetails,
  LapDetails,
  driver,
}: {
  DriverDetails: DriverDetails;
  LapDetails: LapDetails;
  driver: "1" | "2";
}) => {
  const d1 = driver === "1";

  const lapTimeFormatter = (time: number) => {
    if (time === null || !Number.isFinite(time)) {
      return "--:--.---";
    }

    const minutes = Math.floor(time / 60);
    const remainingSeconds = time % 60;

    return `${minutes}:${remainingSeconds.toFixed(3).padStart(6, "0")}`;
  };

  return (
    <div
      className={twMerge(
        "flex flex-col items-center text-center flex-1 gap-2",
        d1 ? "md:text-right md:items-end" : "md:text-left md:items-start",
      )}
    >
      <div>
        <h2 className="font-black text-2xl">{DriverDetails.FullName}</h2>
        <p className="text-yellow-500 text-xs">{DriverDetails.TeamName}</p>
      </div>

      <div className="bg-white w-fit px-5 py-3 rounded-full">
        <p className="font-black text-black text-3xl">
          {lapTimeFormatter(LapDetails.LapTime)}
        </p>
      </div>
    </div>
  );
};

export default TelemetryContent;
