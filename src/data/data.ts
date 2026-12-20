import data2018 from "@/data/2018.json";
import data2019 from "@/data/2019.json";
import data2020 from "@/data/2020.json";
import data2021 from "@/data/2021.json";
import data2022 from "@/data/2022.json";
import data2023 from "@/data/2023.json";
import data2024 from "@/data/2024.json";
import data2025 from "@/data/2025.json";
import data2026 from "@/data/2026.json";
import type { RaceData } from "@/lib/types";

export const getRaceData = (year: number) => {
  switch (year) {
    case 2018:
      return data2018 as RaceData;

    case 2019:
      return data2019 as RaceData;

    case 2020:
      return data2020 as RaceData;

    case 2021:
      return data2021 as RaceData;

    case 2022:
      return data2022 as RaceData;

    case 2023:
      return data2023 as RaceData;

    case 2024:
      return data2024 as RaceData;

    case 2025:
      return data2025 as RaceData;

    case 2026:
      return data2026 as RaceData;

    default:
      break;
  }
};
