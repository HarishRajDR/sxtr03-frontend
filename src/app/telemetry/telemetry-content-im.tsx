"use client";

import { X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Flag } from "@/components/Flag";
import Loading from "@/components/Loading";
import { Button } from "@/components/ui/Button";
import type {
  CornerData,
  DriverDetails,
  EventDetails,
  LapDetails,
  TelemetryData,
} from "@/lib/types";
import TelemetryChart from "./telemetry-chart";
import { LapTime, TyreCompound } from "./telemetry-common";

const API_URL = process.env.NEXT_PUBLIC_SXTR03_BACKEND_API_URL;

function TelemetryContentIM() {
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
            <DriverDetailsTileIM
              DriverDetails={driver1Details}
              LapDetails={driver1LapDetails}
            />
          </article>
        </div>
        <TelemetryChart
          cornerData={cornerData}
          telemetryData={telemetryData}
          driver1Abbreviation={driver1LapDetails.Driver}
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

const DriverDetailsTileIM = ({
  DriverDetails,
  LapDetails,
}: {
  DriverDetails: DriverDetails;
  LapDetails: LapDetails;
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
      }
    };

    fetchDemonym();
  }, [DriverDetails]);

  return (
    <div className="flex items-start justify-center text-center flex-1 gap-5 py-5">
      <div>
        <h2 className="font-black text-4xl">{DriverDetails.FullName}</h2>
        <div className="flex items-center gap-2 not-md:justify-center justify-start">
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
        </div>
      </div>
    </div>
  );
};

export default TelemetryContentIM;
