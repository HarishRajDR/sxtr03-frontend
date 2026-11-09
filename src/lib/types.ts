import type { Dispatch, SetStateAction } from "react";

export type StepperIndicatorProps = {
  currentStep: number;
  id: number;
  name: string;
  setCurrentStep: Dispatch<SetStateAction<number>>;
  disabled?: boolean;
};

export type RaceData = {
  year: number;
  rounds: Round[];
};

export type Round = {
  round: number;
  event: string;
  sessions: Session[];
};

export type Session =
  | "Practice 1"
  | "Practice 2"
  | "Practice 3"
  | "Sprint"
  | "Sprint Shootout"
  | "Sprint Qualifying"
  | "Qualifying"
  | "Race";

export type Drivers = {
  DriverNumber: string;
  DriverId: string;
  FullName: string;
  TeamName: string;
  TeamColor: string;
  ClassifiedPosition: string;
  Laps: Lap[];
};

export type Lap = {
  DriverNumber: string;
  Position: number | null;
  LapNumber: number;
  LapTime: number | null;
  Sector1Time: number | null;
  Sector2Time: number | null;
  Sector3Time: number | null;
  Compound: string;
  TyreLife: number | null;
  TrackStatus: string;
  Deleted?: boolean;
  DeletedReason?: string | null;
};
