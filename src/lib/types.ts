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
