"use client";

import { useRouter } from "next/navigation";
import {
  type Dispatch,
  type FormEvent,
  type SetStateAction,
  useEffect,
  useState,
} from "react";
import type { Drivers, Lap } from "@/lib/types";
import { useDetails } from "../DetailsProvider";
import { Button } from "../ui/Button";
import { Form } from "../ui/Form";
import { Select, SelectItem } from "../ui/Select";
import { Separator } from "../ui/Separator";

const API_URL = process.env.NEXT_PUBLIC_SXTR03_BACKEND_API_URL;

type DriverSelectorProps = {
  setCurrentStep: Dispatch<SetStateAction<number>>;
};

function DriverSelector({ setCurrentStep }: DriverSelectorProps) {
  const router = useRouter();
  const {
    year,
    round,
    session,
    mode,
    setDriver1,
    setDriver1Details,
    setDriver1Lap,
    setDriver2,
    setDriver2Details,
    setDriver2Lap,
    setDriver1LapDetails,
    setDriver2LapDetails,
  } = useDetails();

  const [loading, setLoading] = useState(true);

  const [driverOptions, setDriverOptions] = useState<Drivers[]>([]);
  const [driver1LapOptions, setDriver1LapOptions] = useState<Lap[]>([]);
  const [driver2LapOptions, setDriver2LapOptions] = useState<Lap[]>([]);

  const [selectedDriver1, setSelectedDriver1] = useState<string | null>(null);
  const [selectedDriver2, setSelectedDriver2] = useState<string | null>(null);

  const [selectedDriver1Lap, setSelectedDriver1Lap] = useState<string | null>(
    null,
  );
  const [selectedDriver2Lap, setSelectedDriver2Lap] = useState<string | null>(
    null,
  );

  useEffect(() => {
    setLoading(true);
    if (year && round && session) {
      const params = {
        year: year,
        round: round,
        session: session,
      };

      const query = new URLSearchParams(params).toString();

      fetch(`${API_URL}/drivers?${query}`)
        .then((res) => res.json())
        .then((json) => {
          setLoading(false);
          setDriverOptions(json.data);
          console.log(json.data);
        })
        .catch((error) => console.error(error));
    } else {
      router.push("/setup#step-1");
    }
  }, [year, round, session, router]);

  const parseClassifiedPosition = (value: string) => {
    switch (value) {
      case "R":
        return "DNF";

      case "D":
        return "DSQ";

      case "E":
        return "EXC";

      case "W":
        return "WID";

      case "F":
        return "FTQ";

      case "N":
        return "NC";
    }
    return `${value}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const driver1 = formData.get("driver1")?.toString();
    const driver1Lap = formData.get("driver1Lap")?.toString();

    const driver2 = formData.get("driver2")?.toString();
    const driver2Lap = formData.get("driver2Lap")?.toString();

    if (driver1 && driver1Lap) {
      setDriver1(driver1);
      setDriver1Lap(driver1Lap);

      const d1Details = driverOptions.filter(
        (driver) => driver.DriverNumber === driver1,
      );
      const { Laps, ...d1LapRemoved } = d1Details[0];
      setDriver1Details(d1LapRemoved);

      const d1LapDetails = driver1LapOptions.filter(
        (lap) => lap.LapNumber.toString() === driver1Lap,
      );
      setDriver1LapDetails(d1LapDetails[0]); // The filter will always return only 1 item
    }

    if (mode === "comparison-mode" && driver2 && driver2Lap) {
      setDriver2(driver2);
      setDriver2Lap(driver2Lap);

      const d2Details = driverOptions.filter(
        (driver) => driver.DriverNumber === driver2,
      );
      const { Laps, ...d2LapRemoved } = d2Details[0];
      setDriver2Details(d2LapRemoved);

      const d2LapDetails = driver2LapOptions.filter(
        (lap) => lap.LapNumber.toString() === driver2Lap,
      );
      setDriver2LapDetails(d2LapDetails[0]); // The filter will always return only 1 item
    }

    setCurrentStep(4);
    router.push("/telemetry");
  };

  const getDisabled = () => {
    if (mode === "comparison-mode") {
      return !(
        selectedDriver1 &&
        selectedDriver2 &&
        selectedDriver1Lap &&
        selectedDriver2Lap
      );
    } else {
      return !(selectedDriver1 && selectedDriver1Lap);
    }
  };

  if (loading) {
    return (
      <div
        id="step-3"
        className="w-full h-full shrink-0 flex items-center justify-center snap-start px-3.5"
      >
        Loading...
      </div>
    );
  }

  return (
    <div
      id="step-3"
      className="w-full h-full shrink-0 flex items-center justify-center snap-start px-3.5"
    >
      <Form className="w-full" onSubmit={handleSubmit}>
        <div className="flex gap-3">
          {/* Select Driver #1 */}
          <Select
            name="driver1"
            label={
              mode === "individual-mode" ? "Select Driver" : "Select Driver #1"
            }
            placeholder={
              mode === "individual-mode" ? "Select Driver" : "Select Driver #1"
            }
            isRequired
            value={selectedDriver1}
            onChange={(value) => {
              const correctedValue = value === "" ? null : String(value);
              setSelectedDriver1(correctedValue); // "Key" is type of string | number

              const driver = driverOptions.find(
                (item) => item.DriverNumber === correctedValue,
              );

              if (driver) {
                setDriver1LapOptions(driver.Laps);
              }
            }}
          >
            {driverOptions.map((driver) => (
              <SelectItem
                textValue={`${driver.FullName}`}
                id={driver.DriverNumber}
                key={driver.FullName}
              >
                <div className="w-full flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <p>{driver.FullName}</p>
                    <p className="text-xs">{driver.TeamName}</p>
                  </div>
                  <p>{parseClassifiedPosition(driver.ClassifiedPosition)}</p>
                </div>
              </SelectItem>
            ))}
          </Select>

          {/* Select Lap Driver #1 */}
          <Select
            name="driver1Lap"
            label={
              mode === "individual-mode" ? "Select Lap" : "Select Driver #1 Lap"
            }
            placeholder={
              mode === "individual-mode" ? "Select Lap" : "Select Driver #1 Lap"
            }
            isRequired
            value={selectedDriver1Lap}
            isDisabled={!selectedDriver1}
            onChange={(value) => {
              const correctedValue = value === null ? "" : String(value);
              setSelectedDriver1Lap(correctedValue); // "Key" is type of string | number
            }}
          >
            {driver1LapOptions.map((lap) => (
              <SelectItem
                textValue={`Lap ${lap.LapNumber}`}
                id={`${lap.LapNumber}`}
                key={`${lap.LapNumber}`}
              >
                {lap.LapNumber}
              </SelectItem>
            ))}
          </Select>
        </div>

        {/* Select Driver #2. Enabled only when in comparision-mode */}
        {mode === "comparison-mode" && (
          <>
            <Separator />
            <div className="flex gap-4">
              <Select
                name="driver2"
                label="Select Driver #2"
                placeholder="Select Driver #2"
                value={selectedDriver2}
                onChange={(value) => {
                  const correctedValue = value === null ? "" : String(value);
                  setSelectedDriver2(correctedValue); // "Key" is type of string | number

                  const driver = driverOptions.find(
                    (item) => item.DriverNumber === correctedValue,
                  );

                  if (driver) {
                    setDriver2LapOptions(driver.Laps);
                  }
                }}
                isRequired
              >
                {driverOptions.map((driver) => (
                  <SelectItem
                    textValue={`${driver.FullName}`}
                    id={driver.DriverNumber}
                    key={driver.FullName}
                  >
                    <div className="w-full flex items-center justify-between gap-4">
                      <div className="flex flex-col">
                        <p>{driver.FullName}</p>
                        <p className="text-xs">{driver.TeamName}</p>
                      </div>
                      <p>
                        {parseClassifiedPosition(driver.ClassifiedPosition)}
                      </p>
                    </div>
                  </SelectItem>
                ))}
              </Select>

              {/* Select Lap Driver #2 */}
              <Select
                name="driver2Lap"
                label="Select Driver #2 Lap"
                placeholder="Select Driver #2 Lap"
                isRequired
                isDisabled={!selectedDriver2}
                value={selectedDriver2Lap}
                onChange={(value) => {
                  const correctedValue = value === null ? "" : String(value);
                  setSelectedDriver2Lap(correctedValue); // "Key" is type of string | number
                }}
              >
                {driver2LapOptions.map((lap) => (
                  <SelectItem
                    textValue={`Lap ${lap.LapNumber}`}
                    id={`${lap.LapNumber}`}
                    key={`${lap.LapNumber}`}
                  >
                    {lap.LapNumber}
                  </SelectItem>
                ))}
              </Select>
            </div>
          </>
        )}

        <div className="flex w-full justify-between items-center mt-5">
          <Button
            type="button"
            onClick={() => {
              router.push("/setup#step-2");
              setCurrentStep(2);
            }}
            variant="secondary"
          >
            {"Previous"}
          </Button>
          <div className="flex gap-2.5">
            <Button
              type="reset"
              isDisabled={!selectedDriver1}
              variant="secondary"
            >
              {"Reset"}
            </Button>
            <Button type="submit" isDisabled={getDisabled()}>
              {"Load Telemetry"}
            </Button>
          </div>
        </div>
      </Form>
    </div>
  );
}

export default DriverSelector;
