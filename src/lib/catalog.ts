import modelsJson from "@/data/models.json";
import { calculateCost } from "./calc";
import type {
  AirCleaner,
  CalculatorInput,
  MatchFilter,
  RankedModel,
  RoomResult,
  SortKey,
} from "./types";

export const DATASET = {
  name: "ENERGY STAR Certified Room Air Cleaners V3.0",
  id: "gaa3-swy6",
  url: "https://data.energystar.gov/Active-Specifications/ENERGY-STAR-Certified-Room-Air-Cleaners-V3-0/gaa3-swy6",
  retrieved: "December 23, 2026",
  updated: "December 22, 2026",
};

export const MODELS = modelsJson as AirCleaner[];

export function getModel(slug: string): AirCleaner | undefined {
  return MODELS.find((model) => model.slug === slug);
}

export function modelTitle(model: AirCleaner): string {
  return `${model.brand} ${model.name}`;
}

export function rankModels(
  room: RoomResult,
  input: Pick<CalculatorInput, "electricityRate" | "dailyHours">,
  options: { filter: MatchFilter; sort: SortKey },
): RankedModel[] {
  const ranked = MODELS.map((model) => ({
    model,
    cost: calculateCost(model, room, input.electricityRate, input.dailyHours),
    bestValue: false,
  }));

  const meeting = ranked.filter((row) => row.cost.fit === "meets");
  if (meeting.length > 0) {
    const best = meeting.reduce((winner, row) =>
      row.cost.total5yr < winner.cost.total5yr ? row : winner,
    );
    best.bestValue = true;
  }

  const visible = ranked.filter((row) => {
    if (options.filter === "all") return true;
    if (options.filter === "near") {
      return row.cost.fit === "meets" || row.cost.fit === "near";
    }
    return row.cost.fit === "meets";
  });

  visible.sort((a, b) => {
    switch (options.sort) {
      case "upfront":
        return a.cost.upfront - b.cost.upfront;
      case "smoke":
        return b.model.smokeCadr - a.model.smokeCadr;
      case "efficiency":
        return (b.model.smokeCadrPerWatt ?? 0) - (a.model.smokeCadrPerWatt ?? 0);
      case "fiveYear":
      default:
        return a.cost.total5yr - b.cost.total5yr;
    }
  });

  return visible;
}

export function topValuePicks(
  room: RoomResult,
  input: Pick<CalculatorInput, "electricityRate" | "dailyHours">,
  limit = 5,
): RankedModel[] {
  return rankModels(room, input, { filter: "meets", sort: "fiveYear" }).slice(
    0,
    limit,
  );
}
