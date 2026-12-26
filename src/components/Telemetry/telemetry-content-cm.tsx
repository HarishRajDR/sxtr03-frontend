"use client";

import { X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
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
import TelemetryChart from "./telemetry-chart";
import { DriverDetailsTile } from "./telemetry-common";

const API_URL = process.env.NEXT_PUBLIC_SXTR03_BACKEND_API_URL;

function TelemetryContentCM() {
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
  const year = params.get("year");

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
        toast.error("Error fetching Telemetry data!");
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
    eventDetails &&
    telemetryData &&
    driver1Details &&
    driver1LapDetails &&
    driver2Details &&
    driver2LapDetails &&
    cornerData
  ) {
    return (
      <section className="w-full flex flex-col items-center justify-center px-3.5 mt-3.5 gap-2">
        <div className="w-full flex flex-col max-w-270 gap-4">
          <div className="flex w-full justify-between items-center">
            <div className="flex flex-col">
              <h1 className="font-bold">{`${year} ${eventDetails.EventName}, ${session}`}</h1>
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
              delta={driver1LapDetails.LapTime - driver2LapDetails.LapTime}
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
              delta={driver2LapDetails.LapTime - driver1LapDetails.LapTime}
            />
          </article>
        </div>
        <TelemetryChart
          cornerData={cornerData}
          telemetryData={telemetryData}
          driver1Abbreviation={driver1LapDetails.Driver}
          driver2Abbreviation={driver2LapDetails.Driver}
        />
        <footer className="flex justify-between items-center w-full max-w-270 h-16">
          <p className="text-xs text-neutral-500">
            {"Powered by "}
            <a
              className="underline hover:text-white"
              href="https://docs.fastf1.dev/"
              target="_blank"
              rel="noopener"
            >
              {"FastF1"}
            </a>
          </p>
          <p className="text-xs text-yellow-500">{"SXTR//03"}</p>
          <p className="text-xs text-neutral-500">
            {"© 2026 "}
            <a
              className="underline hover:text-white"
              href="https://harishraj.in/"
              target="_blank"
              rel="noopener"
            >
              {"Harish Raj D R"}
            </a>
          </p>
        </footer>
      </section>
    );
  }

  toast.error("Error fetching Telemetry data!");

  return (
    <section className="w-full flex flex-col items-center justify-center px-3.5 mt-3.5">
      <h2>{"Missing Values"}</h2>
    </section>
  );
}

export default TelemetryContentCM;
