"use client";

import { createContext, type ReactNode, useContext, useState } from "react";
import type { Drivers, Lap } from "@/lib/types";

export type ModeType = "individual-mode" | "comparison-mode";

type OmittedLapDrivers = Omit<Drivers, "Laps"> | null;

type ContextType = {
  mode: ModeType;
  setMode: (value: ModeType) => void;

  year: string;
  setYear: (value: string) => void;

  round: string;
  setRound: (value: string) => void;

  session: string;
  setSession: (value: string) => void;

  driver1: string;
  setDriver1: (value: string) => void;

  driver1Lap: string;
  setDriver1Lap: (value: string) => void;

  driver2: string;
  setDriver2: (value: string) => void;

  driver2Lap: string;
  setDriver2Lap: (value: string) => void;

  driver1Details: OmittedLapDrivers | null;
  setDriver1Details: (value: OmittedLapDrivers) => void;

  driver2Details: OmittedLapDrivers | null;
  setDriver2Details: (value: OmittedLapDrivers) => void;

  driver1LapDetails: Lap | null;
  setDriver1LapDetails: (value: Lap) => void;

  driver2LapDetails: Lap | null;
  setDriver2LapDetails: (value: Lap) => void;

  resetValues: () => void;
};

const DetailsContext = createContext<ContextType | null>(null);

export default function DetailsProvider({ children }: { children: ReactNode }) {
  const [mode, _setMode] = useState<ModeType>(
    sessionStorage.getItem("mode") === "individual-mode"
      ? "individual-mode"
      : "comparison-mode",
  );
  const [year, _setYear] = useState<string>(
    sessionStorage.getItem("year") || "2018",
  );
  const [round, _setRound] = useState<string>(
    sessionStorage.getItem("round") || "",
  );
  const [session, _setSession] = useState<string>(
    sessionStorage.getItem("session") || "",
  );
  const [driver1, _setDriver1] = useState<string>(
    sessionStorage.getItem("driver1") || "",
  );
  const [driver1Lap, _setDriver1Lap] = useState<string>(
    sessionStorage.getItem("driver1Lap") || "",
  );
  const [driver2, _setDriver2] = useState<string>(
    sessionStorage.getItem("driver2") || "",
  );
  const [driver2Lap, _setDriver2Lap] = useState<string>(
    sessionStorage.getItem("driver2Lap") || "",
  );

  const [driver1Details, _setDriver1Details] =
    useState<OmittedLapDrivers>(null);
  const [driver2Details, _setDriver2Details] =
    useState<OmittedLapDrivers>(null);

  const [driver1LapDetails, _setDriver1LapDetails] = useState<Lap | null>(null);
  const [driver2LapDetails, _setDriver2LapDetails] = useState<Lap | null>(null);

  const setMode = (value: ModeType) => {
    _setMode(value);
    sessionStorage.setItem("mode", value);
  };

  const setYear = (value: string) => {
    _setYear(value);
    sessionStorage.setItem("year", value.toString());
  };

  const setRound = (value: string) => {
    _setRound(value);
    sessionStorage.setItem("round", value);
  };

  const setSession = (value: string) => {
    _setSession(value);
    sessionStorage.setItem("session", value);
  };

  const setDriver1 = (value: string) => {
    _setDriver1(value);
    sessionStorage.setItem("driver1", value);
  };

  const setDriver1Details = (value: OmittedLapDrivers) => {
    _setDriver1Details(value);
    sessionStorage.setItem("driver1Details", JSON.stringify(value));
  };

  const setDriver1Lap = (value: string) => {
    _setDriver1Lap(value);
    sessionStorage.setItem("driver1Lap", value);
  };

  const setDriver1LapDetails = (value: Lap) => {
    _setDriver1LapDetails(value);
    sessionStorage.setItem("driver1LapDetails", JSON.stringify(value));
  };

  const setDriver2 = (value: string) => {
    _setDriver2(value);
    sessionStorage.setItem("driver2", value);
  };

  const setDriver2Details = (value: OmittedLapDrivers) => {
    _setDriver2Details(value);
    sessionStorage.setItem("driver2Details", JSON.stringify(value));
  };

  const setDriver2Lap = (value: string) => {
    _setDriver2Lap(value);
    sessionStorage.setItem("driver2Lap", value);
  };

  const setDriver2LapDetails = (value: Lap) => {
    _setDriver2LapDetails(value);
    sessionStorage.setItem("driver2LapDetails", JSON.stringify(value));
  };

  const resetValues = () => {
    _setYear("");
    _setRound("");
    _setSession("");
    _setDriver1("");
    _setDriver1Details(null);
    _setDriver1Lap("");
    _setDriver1LapDetails(null);
    _setDriver2("");
    _setDriver2Details(null);
    _setDriver2Lap("");
    _setDriver2LapDetails(null);

    sessionStorage.removeItem("mode");
    sessionStorage.removeItem("year");
    sessionStorage.removeItem("round");
    sessionStorage.removeItem("session");
    sessionStorage.removeItem("driver1");
    sessionStorage.removeItem("driver1Details");
    sessionStorage.removeItem("driver1Lap");
    sessionStorage.removeItem("driver1LapDetails");
    sessionStorage.removeItem("driver2");
    sessionStorage.removeItem("driver2Details");
    sessionStorage.removeItem("driver2Lap");
    sessionStorage.removeItem("driver2LapDetails");
  };

  const details = {
    mode,
    setMode,
    year,
    setYear,
    round,
    setRound,
    session,
    setSession,
    driver1,
    setDriver1,
    driver1Details,
    setDriver1Details,
    driver1Lap,
    setDriver1Lap,
    driver1LapDetails,
    setDriver1LapDetails,
    driver2,
    setDriver2,
    driver2Details,
    setDriver2Details,
    driver2Lap,
    setDriver2Lap,
    driver2LapDetails,
    setDriver2LapDetails,
    resetValues,
  };

  return (
    <DetailsContext.Provider value={details}>
      {children}
    </DetailsContext.Provider>
  );
}

export function useDetails() {
  const context = useContext(DetailsContext);

  if (context === null) {
    throw new Error("useDetails must be used within a DetailsProvider");
  }

  return context;
}
