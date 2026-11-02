"use client";

import { createContext, type ReactNode, useContext, useState } from "react";
import type { Lap } from "@/lib/types";

export type ModeType = "individual-mode" | "comparison-mode";

type ContextType = {
  mode: ModeType;
  setMode: (value: ModeType) => void;

  year: number;
  setYear: (value: number) => void;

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

  driver1LapDetails: Lap | null;
  setDriver1LapDetails: (value: Lap) => void;

  driver2LapDetails: Lap | null;
  setDriver2LapDetails: (value: Lap) => void;

  resetValues: () => void;
};

const DetailsContext = createContext<ContextType | null>(null);

export default function DetailsProvider({ children }: { children: ReactNode }) {
  const [mode, _setMode] = useState<ModeType>("comparison-mode");
  const [year, _setYear] = useState<number>(2018);
  const [round, _setRound] = useState<string>("");
  const [session, _setSession] = useState<string>("");
  const [driver1, _setDriver1] = useState<string>("");
  const [driver1Lap, _setDriver1Lap] = useState<string>("");
  const [driver2, _setDriver2] = useState<string>("");
  const [driver2Lap, _setDriver2Lap] = useState<string>("");

  const [driver1LapDetails, _setDriver1LapDetails] = useState<Lap | null>(null);
  const [driver2LapDetails, _setDriver2LapDetails] = useState<Lap | null>(null);

  const setMode = (value: ModeType) => {
    _setMode(value);
  };

  const setYear = (value: number) => {
    _setYear(value);
  };

  const setRound = (value: string) => {
    _setRound(value);
  };

  const setSession = (value: string) => {
    _setSession(value);
  };

  const setDriver1 = (value: string) => {
    _setDriver1(value);
  };

  const setDriver2 = (value: string) => {
    _setDriver2(value);
  };

  const setDriver1Lap = (value: string) => {
    _setDriver1Lap(value);
  };

  const setDriver2Lap = (value: string) => {
    _setDriver2Lap(value);
  };

  const setDriver1LapDetails = (value: Lap) => {
    _setDriver1LapDetails(value);
  };

  const setDriver2LapDetails = (value: Lap) => {
    _setDriver2LapDetails(value);
  };

  const resetValues = () => {
    _setYear(2018);
    _setRound("");
    _setSession("");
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
    driver1Lap,
    setDriver1Lap,
    driver2,
    setDriver2,
    driver2Lap,
    setDriver2Lap,
    driver1LapDetails,
    setDriver1LapDetails,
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
