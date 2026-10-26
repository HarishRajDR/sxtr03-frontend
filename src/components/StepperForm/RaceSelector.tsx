"use client";

import { useRouter } from "next/navigation";
import { type Dispatch, type SetStateAction, useState } from "react";
import { getRaceData } from "@/data/data";
import type { Round, Session } from "@/lib/types";
import { useDetails } from "../DetailsProvider";
import { Button } from "../ui/Button";
import { Form } from "../ui/Form";
import { Select, SelectItem } from "../ui/Select";

const startYear = 2018;
const currentYear = new Date().getFullYear();
const YEARS: number[] = [];

for (let year = startYear; year <= currentYear; year++) {
  YEARS.push(year);
}

function RaceSelector({
  setCurrentStep,
}: {
  setCurrentStep: Dispatch<SetStateAction<number>>;
}) {
  const [raceData, setRaceData] = useState<Round[]>([]);

  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedRound, setSelectedRound] = useState<string | null>(null);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);

  const [sessionItems, setSessionItems] = useState<Session[]>([]);

  const router = useRouter();
  const { setYear, setRound, setSession, resetValues } = useDetails();

  const fetchRaceData = async (year: number | null) => {
    if (year) {
      const data = getRaceData(year);
      if (data) {
        setRaceData(data.rounds);
      }
    }
  };

  const getSessions = (eventName: string) => {
    const findSession = raceData.find((value) => value.event === eventName);
    if (findSession) {
      return findSession.sessions;
    }

    return [];
  };

  const buttonDisabled = () => {
    return !(selectedYear && selectedRound && selectedSession);
  };

  return (
    <div
      id="step-2"
      className="w-full h-full shrink-0 flex flex-col items-center justify-center snap-start"
    >
      <Form
        className="w-full"
        onSubmit={async (event) => {
          event.preventDefault();
          const form = event.target as HTMLFormElement;
          const formData = new FormData(form);

          const yearData = formData.get("year")?.toString();
          const roundData = formData.get("round")?.toString();
          const sessionData = formData.get("session")?.toString();

          if (yearData && roundData && sessionData) {
            setYear(Number(yearData));
            setRound(roundData);
            setSession(sessionData);
          }

          setCurrentStep(3);
          router.push("/setup#step-3");
        }}
      >
        {/* Select Year */}
        <Select
          name="year"
          value={selectedYear}
          onChange={(value) => {
            const correctedValue = value === null ? null : Number(value);
            setSelectedYear(correctedValue); // "Key" is type of string | number
            fetchRaceData(correctedValue);
          }}
          label="Select Year"
          placeholder="Selct a year"
          isRequired
        >
          {YEARS.map((year) => (
            <SelectItem textValue={`${year}`} id={year} key={year}>
              {year}
            </SelectItem>
          ))}
        </Select>

        {/* Select Round */}
        <Select
          name="round"
          value={selectedRound}
          onChange={(value) => {
            const correctedValue = value === null ? null : String(value);
            setSelectedRound(correctedValue); // "Key" is type of string | number
            if (correctedValue) {
              const sessions = getSessions(correctedValue);
              setSessionItems(sessions);
            }
          }}
          label="Select Round"
          placeholder="Selct a Round"
          isDisabled={!selectedYear}
          isRequired
        >
          {raceData.map((round) => (
            <SelectItem
              textValue={`${round.event}`}
              id={round.event}
              key={round.event}
            >
              {round.event}
            </SelectItem>
          ))}
        </Select>

        {/* Select Session */}
        <Select
          name="session"
          value={selectedSession}
          onChange={(value) => {
            const correctedValue = value === null ? null : String(value);
            setSelectedSession(correctedValue); // "Key" is type of string | number
          }}
          label="Select Session"
          placeholder="Selct a Session"
          isDisabled={!selectedRound}
          isRequired
        >
          {sessionItems.map((session) => (
            <SelectItem textValue={session} id={session} key={session}>
              {session}
            </SelectItem>
          ))}
        </Select>

        <div className="flex w-full justify-between items-center mt-5">
          <Button
            type="button"
            onClick={() => {
              router.push("/setup#step-1");
              setCurrentStep(1);
            }}
            variant="secondary"
          >
            {"Previous"}
          </Button>
          <div className="flex gap-2.5">
            <Button
              type="reset"
              isDisabled={!selectedYear}
              variant="secondary"
              onClick={resetValues}
            >
              {"Reset"}
            </Button>
            <Button type="submit" isDisabled={buttonDisabled()}>
              {"Next"}
            </Button>
          </div>
        </div>
      </Form>
    </div>
  );
}

export default RaceSelector;
