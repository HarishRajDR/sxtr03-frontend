"use client";

import { createContext, type ReactNode, useContext, useState } from "react";

export type ModeType = "individual-mode" | "comparison-mode";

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

  resetValues: () => void;
};

const DetailsContext = createContext<ContextType | null>(null);

export default function DetailsProvider({ children }: { children: ReactNode }) {
  const [mode, _setMode] = useState<ModeType>("comparison-mode");
  const [year, _setYear] = useState<string>("2018");
  const [round, _setRound] = useState<string>("");
  const [session, _setSession] = useState<string>("");
  const [driver1, _setDriver1] = useState<string>("");
  const [driver1Lap, _setDriver1Lap] = useState<string>("");
  const [driver2, _setDriver2] = useState<string>("");
  const [driver2Lap, _setDriver2Lap] = useState<string>("");

  const setMode = (value: ModeType) => {
    _setMode(value);
  };

  const setYear = (value: string) => {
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

  const setDriver1Lap = (value: string) => {
    _setDriver1Lap(value);
  };

  const setDriver2 = (value: string) => {
    _setDriver2(value);
  };

  const setDriver2Lap = (value: string) => {
    _setDriver2Lap(value);
  };

  const resetValues = () => {
    _setYear("");
    _setRound("");
    _setSession("");
    _setDriver1("");
    _setDriver1Lap("");
    _setDriver2("");
    _setDriver2Lap("");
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
