import { Radio, RadioGroup } from "../ui/RadioGroup";

function ModeSelector() {
  return (
    <div
      id="step-1"
      className="w-full h-full shrink-0 flex flex-col items-start justify-center snap-start py-4 px-9"
    >
      <RadioGroup
        description="Select a mode to explore telemetry for a single driver or compare two drivers side by side."
        className="w-full"
        defaultValue={"individual-mode"}
        isRequired
      >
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
      </RadioGroup>
    </div>
  );
}

export default ModeSelector;
