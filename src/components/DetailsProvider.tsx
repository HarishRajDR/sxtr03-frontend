"use client";

import { createContext, type ReactNode, useContext, useState } from "react";

export type ModeType = "individual-mode" | "comparison-mode";

type ContextType = {
  mode: ModeType;
  setMode: (value: ModeType) => void;

  year: number;
  setYear: (value: number) => void;

  round: string | undefined;
  setRound: (value: string) => void;

  session: string | undefined;
  setSession: (value: string) => void;

  driver1: string;
  setDriver1: (value: string) => void;

  driver1Lap: number | undefined;
  setDriver1Lap: (value: number) => void;

  driver2?: string;
  setDriver2: (value: string) => void;

  driver2Lap?: number | undefined;
  setDriver2Lap?: (value: number) => void;

  resetValues: () => void;
};

const DetailsContext = createContext<ContextType | null>(null);

export default function DetailsProvider({ children }: { children: ReactNode }) {
  const [mode, _setMode] = useState<ModeType>("individual-mode");
  const [year, _setYear] = useState<number>(2018);
  const [round, _setRound] = useState<string | undefined>();
  const [session, _setSession] = useState<string | undefined>();
  const [driver1, _setDriver1] = useState<string>("");
  const [driver2Lap, _setDriver2Lap] = useState<number | undefined>();
  const [driver2, _setDriver2] = useState<string>("");
  const [driver1Lap, _setDriver1Lap] = useState<number | undefined>();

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

  const setDriver1Lap = (value: number) => {
    _setDriver1Lap(value);
  };

  const setDriver2Lap = (value: number) => {
    _setDriver2Lap(value);
  };

  const resetValues = () => {
    _setYear(2018);
    _setRound(undefined);
    _setSession(undefined);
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
