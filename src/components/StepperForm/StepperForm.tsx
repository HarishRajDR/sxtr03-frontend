"use client";

import { CircleCheck, CircleDashed } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Dispatch, SetStateAction } from "react";
import { twMerge } from "tailwind-merge";
import type { StepperIndicatorProps } from "@/lib/types";
import { Button } from "../ui/Button";
import DriverSelector from "./DriverSelector";
import ModeSelector from "./ModeSelector";
import RaceSelector from "./RaceSelector";

function StepperForm({
  setCurrentStep,
}: {
  currentStep: number;
  setCurrentStep: Dispatch<SetStateAction<number>>;
}) {
  return (
    <div className="flex items-center w-full h-full overflow-x-hidden overscroll-x-contain scrollbar-none snap-x snap-mandatory scroll-smooth">
      <ModeSelector setCurrentStep={setCurrentStep} />
      <RaceSelector setCurrentStep={setCurrentStep} />
      <DriverSelector setCurrentStep={setCurrentStep} />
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
      className={twMerge(
        "flex w-64 h-14 gap-2 flex-1",
        props.currentStep === props.id && "bg-neutral-900",
        props.currentStep > props.id && "bg-yellow-500/20",
        props.currentStep < props.id && "text-yellow-500/20",
      )}
      variant="quiet"
      isDisabled={props.disabled}
    >
      {props.currentStep > props.id ? (
        <CircleCheck size={12} className="text-yellow-500" />
      ) : (
        <CircleDashed size={12} />
      )}
      <div className="flex flex-col items-start">
        <p
          className={twMerge(
            props.currentStep === props.id && "text-white",
            props.currentStep > props.id && "text-yellow-500",
          )}
        >
          {props.name}
        </p>
      </div>
    </Button>
  );
};

export default StepperForm;
