import type { Dispatch, SetStateAction } from "react";

export type StepperIndicatorProps = {
  currentStep: number;
  id: number;
  name: string;
  setCurrentStep: Dispatch<SetStateAction<number>>;
};
