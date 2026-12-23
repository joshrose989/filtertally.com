export type FitStatus = "meets" | "near" | "undersized";

export type SortKey = "fiveYear" | "upfront" | "smoke" | "efficiency";

export type MatchFilter = "meets" | "near" | "all";

export type SizeMode = "dimensions" | "area";

export type AchPresetId = "general" | "allergies" | "wildfire" | "custom";

export interface AirCleaner {
  slug: string;
  brand: string;
  name: string;
  modelNumber: string;
  energyStarId: number;
  energyStarBrand: string;
  energyStarModelName: string;
  energyStarModelNumber: string;
  roomSizeSqFt: number;
  smokeCadr: number;
  dustCadr: number;
  pollenCadr: number;
  pm25Cadr: number | null;
  smokeCadrPerWatt: number | null;
  integratedEnergyFactor: number | null;
  annualKwh: number;
  ozonePpb: number | null;
  filterType: string | null;
  filterReplacementModel: string | null;
  filter2Type: string | null;
  automaticMode: string | null;
  connected: boolean;
  mostEfficient: boolean;
  dateCertified: string;
  estimatedStreetPrice: number;
  estimatedFilterPrice: number;
  estimatedFilterMonths: number;
  searchQuery: string;
}

export interface CalculatorInput {
  sizeMode: SizeMode;
  lengthFt: number;
  widthFt: number;
  heightFt: number;
  squareFeet: number;
  electricityRate: number;
  dailyHours: number;
  achPreset: AchPresetId;
  customAch: number;
}

export interface RoomResult {
  squareFeet: number;
  volumeCuFt: number;
  targetAch: number;
  requiredSmokeCadr: number;
  energyStarRoomCadr: number;
}

export interface CostBreakdown {
  upfront: number;
  electricity5yr: number;
  filters5yr: number;
  total5yr: number;
  adjustedAnnualKwh: number;
  filterReplacements: number;
  deliveredAch: number;
  fit: FitStatus;
}

export interface RankedModel {
  model: AirCleaner;
  cost: CostBreakdown;
  bestValue: boolean;
}
