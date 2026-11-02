"use client";

import { useRouter } from "next/navigation";
import type { Dispatch, SetStateAction } from "react";
import { useDetails } from "../DetailsProvider";
import { Button } from "../ui/Button";
import { Radio, RadioGroup } from "../ui/RadioGroup";

function ModeSelector({
  setCurrentStep,
}: {
  setCurrentStep: Dispatch<SetStateAction<number>>;
}) {
  const { mode, setMode } = useDetails();
  const router = useRouter();

  const onChangeHandler = (value: string) => {
    if (value === "individual-mode" || value === "comparison-mode") {
      setMode(value);
    }
  };

  return (
    <div
      id="step-1"
      className="w-full h-full shrink-0 flex flex-col items-start justify-center snap-start px-3.5"
    >
      <RadioGroup
        description="Select a mode to explore telemetry for a single driver or compare two drivers side by side."
        className="w-full flex-col"
        defaultValue={"comparison-mode"}
        value={mode}
        onChange={onChangeHandler}
        isRequired
        orientation={"vertical"}
      >
        <Radio
          value="comparison-mode"
          className="flex-1 cursor-pointer bg-neutral-900 p-4 rounded-2xl"
        >
          <div>
            <p>{"Comparison Mode"}</p>
            <p className="text-xs text-neutral-500">
              {"Compare telemetry data for two drivers from the same session."}
            </p>
          </div>
        </Radio>
        <Radio
          value="individual-mode"
          className="flex-1 cursor-pointer bg-neutral-900 p-4 rounded-2xl"
        >
          <div>
            <p>{"Individual Mode"}</p>
            <p className="text-xs text-neutral-500">
              {"Explore telemetry data for one driver."}
            </p>
          </div>
        </Radio>
      </RadioGroup>
      <div className="flex w-full justify-end items-center mt-5">
        <Button
          type="button"
          onClick={() => {
            router.push("/setup#step-2");
            setCurrentStep(2);
          }}
        >
          {"Next"}
        </Button>
      </div>
    </div>
  );
}

export default ModeSelector;
