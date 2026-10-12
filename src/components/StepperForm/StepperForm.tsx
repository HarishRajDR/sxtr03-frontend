"use client";

import { useRouter } from "next/navigation";
import type { Dispatch, SetStateAction } from "react";
import type { StepperIndicatorProps } from "@/lib/types";
import { Button } from "../ui/Button";
import DriverSelector from "./DriverSelector";
import ModeSelector from "./ModeSelector";
import RaceSelector from "./RaceSelector";

function StepperForm({
  currentStep,
  setCurrentStep,
}: {
  currentStep: number;
  setCurrentStep: Dispatch<SetStateAction<number>>;
}) {
  const router = useRouter();

  const goToPrevious = () => {
    const step = currentStep;

    switch (step) {
      case 2:
      case 3:
        router.push(`/setup#step-${step - 1}`);
        setCurrentStep(step - 1);
        break;
    }
  };

  const goToNext = () => {
    const step = currentStep;

    switch (step) {
      case 1:
      case 2:
        router.push(`/setup#step-${step + 1}`);
        setCurrentStep(step + 1);
        break;
    }
  };

  const handleSubmit = () => {
    console.log("Submit!");
  };

  return (
    <div>
      <div className="flex w-full h-64 overflow-x-hidden overscroll-x-contain scrollbar-none snap-x snap-mandatory scroll-smooth">
        <ModeSelector />
        <RaceSelector />
        <DriverSelector />
      </div>
      <div className="flex justify-between items-center">
        <Button
          variant="secondary"
          type="button"
          onClick={goToPrevious}
          isDisabled={currentStep === 1}
        >
          {"Previous"}
        </Button>
        <Button
          type="button"
          onClick={currentStep === 3 ? handleSubmit : goToNext}
        >
          {currentStep === 3 ? "Submit" : "Next"}
        </Button>
      </div>
    </div>
  );
}

export const StepperIndicators = (props: StepperIndicatorProps) => {
  const router = useRouter();

  return (
    <Button
      onClick={() => {
        props.setCurrentStep(props.id);
        router.push(`/setup#step-${props.id}`);
      }}
      className="w-full h-full flex-1"
      variant="quiet"
    >
      <h2>{props.name}</h2>
      <p>{props.description}</p>
    </Button>
  );
};

export default StepperForm;
