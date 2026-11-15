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

export type TelemetryResponse = {
  CornerData: CornerData[];
  EventDetails: EventDetails;
  TelemetryData: TelemetryData[];
  Driver1Details: DriverDetails;
  Driver1LapDetails: LapDetails;
  Driver2Details?: DriverDetails;
  Driver2LapDetails?: LapDetails;
};

export type EventDetails = {
  RoundNumber: number;
  Country: string;
  Location: string;
  OfficialEventName: string;
  EventDate: string;
  EventName: string;
  EventFormat: string;
  Session1: string;
  Session1Date: Date;
  Session1DateUtc: string;
  Session2: string;
  Session2Date: Date;
  Session2DateUtc: string;
  Session3: string;
  Session3Date: Date;
  Session3DateUtc: string;
  Session4: string;
  Session4Date: Date;
  Session4DateUtc: string;
  Session5: string;
  Session5Date: Date;
  Session5DateUtc: string;
  F1ApiSupport: boolean;
};

export type CornerData = {
  X: number;
  Y: number;
  Number: number;
  Letter: string;
  Angle: number;
  Distance: number;
};

export type TelemetryData = {
  d1RPM: number | null;
  d1Speed: number | null;
  d1nGear: number | null;
  d1Throttle: number | null;
  d1Brake: number | null;
  d1DRS: number | null;
  d1Distance: number | null;
  d1Time: number | null;
  d2RPM?: number | null;
  d2Speed?: number | null;
  d2nGear?: number | null;
  d2Throttle?: number | null;
  d2Brake?: number | null;
  d2DRS?: number | null;
  d2Distance?: number | null;
  d2Time?: number | null;
};

export type LapDetails = {
  Time: number;
  Driver: string;
  DriverNumber: string;
  LapTime: number;
  LapNumber: number;
  Stint: number;
  PitOutTime: string;
  PitInTime: string;
  Sector1Time: string;
  Sector2Time: number;
  Sector3Time: number;
  Sector1SessionTime: string;
  Sector2SessionTime: number;
  Sector3SessionTime: number;
  SpeedI1: number;
  SpeedI2: number;
  SpeedFL: number;
  SpeedST: number;
  IsPersonalBest: boolean;
  Compound: string;
  TyreLife: number;
  FreshTyre: boolean;
  Team: string;
  LapStartTime: number;
  LapStartDate: string;
  TrackStatus: string;
  Position: number;
  Deleted: boolean;
  DeletedReason: string;
  FastF1Generated: boolean;
  IsAccurate: boolean;
};

export type DriverDetails = {
  DriverNumber: string;
  DriverId: string;
  FullName: string;
  TeamName: string;
  TeamColor: string;
  Position: number;
  ClassifiedPosition: string;
  GridPosition: number;
  Status: string;
};
