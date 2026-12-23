import type {
  AchPresetId,
  CalculatorInput,
  CostBreakdown,
  FitStatus,
  RoomResult,
} from "./types";

/** ENERGY STAR / AHAM AC-7 annual energy figures assume 16 hours/day of active use. */
export const ENERGY_STAR_ACTIVE_HOURS_PER_DAY = 16;

/** Near-match band: smoke CADR is at least 90% of the required minimum. */
export const NEAR_MATCH_RATIO = 0.9;

export const ACH_PRESETS: Record<
  Exclude<AchPresetId, "custom">,
  { ach: number; label: string; summary: string }
> = {
  general: {
    ach: 4.0,
    label: "General Clean Air",
    summary:
      "A lighter target for everyday dust and household particles in a typical room.",
  },
  allergies: {
    ach: 4.8,
    label: "Allergies & Pets",
    summary:
      "The AHAM / EPA benchmark behind certified room-size ratings: about 4.8 air changes per hour.",
  },
  wildfire: {
    ach: 6.0,
    label: "Wildfire Smoke & Heavy Pollutants",
    summary:
      "A higher target when fine smoke or heavy particle loads need faster turnover.",
  },
};

export const DEFAULT_INPUT: CalculatorInput = {
  sizeMode: "dimensions",
  lengthFt: 16,
  widthFt: 12,
  heightFt: 8,
  squareFeet: 192,
  electricityRate: 0.16,
  dailyHours: 24,
  achPreset: "allergies",
  customAch: 4.8,
};

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function targetAch(input: CalculatorInput): number {
  if (input.achPreset === "custom") {
    return clamp(input.customAch, 2, 8);
  }
  return ACH_PRESETS[input.achPreset].ach;
}

export function squareFeetFromInput(input: CalculatorInput): number {
  if (input.sizeMode === "area") {
    return clamp(input.squareFeet, 20, 4000);
  }
  return clamp(input.lengthFt, 1, 200) * clamp(input.widthFt, 1, 200);
}

export function roomVolumeCuFt(input: CalculatorInput): number {
  const height = clamp(input.heightFt, 6, 20);
  return squareFeetFromInput(input) * height;
}

/** Required minimum smoke CADR: (room volume in cu ft × target ACH) / 60. */
export function requiredSmokeCadr(volumeCuFt: number, ach: number): number {
  return (volumeCuFt * ach) / 60;
}

/** ENERGY STAR certified room size is smoke CADR × 1.55, the 4.8 ACH / 8 ft rule of thumb. */
export function energyStarCadrForRoom(squareFeet: number): number {
  return squareFeet / 1.55;
}

export function deliveredAch(smokeCadr: number, volumeCuFt: number): number {
  if (volumeCuFt <= 0) return 0;
  return (smokeCadr * 60) / volumeCuFt;
}

export function fitStatus(smokeCadr: number, required: number): FitStatus {
  if (smokeCadr + 1e-9 >= required) return "meets";
  if (smokeCadr + 1e-9 >= required * NEAR_MATCH_RATIO) return "near";
  return "undersized";
}

export function adjustedAnnualKwh(
  energyStarAnnualKwh: number,
  dailyHours: number,
): number {
  const hours = clamp(dailyHours, 1, 24);
  return energyStarAnnualKwh * (hours / ENERGY_STAR_ACTIVE_HOURS_PER_DAY);
}

/**
 * Units ship with a first filter set. Over 60 months, replacements are the
 * changes that occur after that starter set, through the end of year 5.
 */
export function filterReplacementsInFiveYears(intervalMonths: number): number {
  if (intervalMonths <= 0) return 0;
  return Math.max(0, Math.ceil(60 / intervalMonths) - 1);
}

export function calculateRoom(input: CalculatorInput): RoomResult {
  const squareFeet = squareFeetFromInput(input);
  const volumeCuFt = roomVolumeCuFt(input);
  const ach = targetAch(input);
  return {
    squareFeet,
    volumeCuFt,
    targetAch: ach,
    requiredSmokeCadr: requiredSmokeCadr(volumeCuFt, ach),
    energyStarRoomCadr: energyStarCadrForRoom(squareFeet),
  };
}

export function calculateCost(
  model: {
    smokeCadr: number;
    annualKwh: number;
    estimatedStreetPrice: number;
    estimatedFilterPrice: number;
    estimatedFilterMonths: number;
  },
  room: RoomResult,
  electricityRate: number,
  dailyHours: number,
): CostBreakdown {
  const adjusted = adjustedAnnualKwh(model.annualKwh, dailyHours);
  const replacements = filterReplacementsInFiveYears(model.estimatedFilterMonths);
  const electricity5yr = adjusted * clamp(electricityRate, 0.01, 1) * 5;
  const filters5yr = model.estimatedFilterPrice * replacements;
  const upfront = model.estimatedStreetPrice;
  return {
    upfront,
    electricity5yr,
    filters5yr,
    total5yr: upfront + electricity5yr + filters5yr,
    adjustedAnnualKwh: adjusted,
    filterReplacements: replacements,
    deliveredAch: deliveredAch(model.smokeCadr, room.volumeCuFt),
    fit: fitStatus(model.smokeCadr, room.requiredSmokeCadr),
  };
}

export function inputFromSquareFeet(
  squareFeet: number,
  overrides: Partial<CalculatorInput> = {},
): CalculatorInput {
  return {
    ...DEFAULT_INPUT,
    sizeMode: "area",
    squareFeet,
    lengthFt: Math.round(Math.sqrt(squareFeet) * 10) / 10,
    widthFt: Math.round((squareFeet / Math.sqrt(squareFeet)) * 10) / 10,
    ...overrides,
  };
}
