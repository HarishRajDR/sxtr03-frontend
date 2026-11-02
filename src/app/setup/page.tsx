"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, ViewTransition } from "react";
import { twMerge } from "tailwind-merge";
import { useDetails } from "@/components/DetailsProvider";
import StepperForm, {
  StepperIndicators,
} from "@/components/StepperForm/StepperForm";
import { Button } from "@/components/ui/Button";
import { Separator } from "@/components/ui/Separator";

export default function Setup() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const { session } = useDetails();

  const router = useRouter();

  return (
    <div className="flex w-full min-h-[calc(100svh-56px)] items-center justify-center overflow-y-hidden">
      <article className="flex w-full flex-col bg-background p-4 rounded-3xl lg:drop-shadow-lg max-w-2xl">
        <div className="flex items-center justify-between gap-4">
          <Button variant="quiet" onClick={() => router.push("/")}>
            <ChevronLeft size={16} />
            <span>{"Back"}</span>
          </Button>
        </div>
        <div>
          <div className="flex items-center gap-4 my-4">
            <StepperIndicators
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
              name={"Mode"}
              id={1}
            />
            <Separator
              className={twMerge(
                "flex-1",
                currentStep >= 2 ? "bg-yellow-500" : "",
              )}
            />
            <StepperIndicators
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
              name={"Race"}
              id={2}
            />
            <Separator
              className={twMerge(
                "flex-1",
                currentStep >= 3 ? "bg-yellow-500" : "",
              )}
            />
            <StepperIndicators
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
              name={"Drivers"}
              id={3}
              disabled={!session}
            />
          </div>
          <StepperForm
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
          />
        </div>
      </article>
      <ViewTransition name="gradient" share={"expand"} default="none">
        <div className="absolute hidden -z-1 min-h-[calc(100svh-56px)] lg:block w-screen">
          <div className="mesh-gradient absolute inset-0  w-full"></div>
        </div>
      </ViewTransition>
    </div>
  );
}
