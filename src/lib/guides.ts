import type { AchPresetId } from "./types";

export const ROOM_SIZES = [150, 300, 500, 800] as const;

export type RoomSize = (typeof ROOM_SIZES)[number];

export interface GuidePage {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  achPreset: AchPresetId;
  customAch?: number;
  squareFeet: number;
  dailyHours: number;
  sections: { heading: string; body: string }[];
}

export const GUIDES: GuidePage[] = [
  {
    slug: "wildfire-smoke",
    title: "Air purifier CADR for wildfire smoke",
    description:
      "Size a room air cleaner for wildfire smoke using smoke CADR, a 6.0 ACH target, and 5-year ownership cost.",
    eyebrow: "Use case",
    achPreset: "wildfire",
    squareFeet: 300,
    dailyHours: 24,
    sections: [
      {
        heading: "Why smoke CADR is the number that matters",
        body: "Wildfire smoke is dominated by fine particles, often discussed as PM2.5. AHAM smoke CADR measures how quickly a purifier removes those small particles. Dust and pollen CADR describe larger particles and can look higher without telling you how the unit handles smoke.",
      },
      {
        heading: "A 6.0 ACH target for heavy smoke",
        body: "The calculator uses Required Smoke CADR = (room volume × target ACH) / 60. For smoke events, 6.0 air changes per hour is a practical step up from the 4.8 ACH allergies benchmark. Run the unit continuously, keep windows closed, and replace filters on schedule — smoke loads filters faster.",
      },
      {
        heading: "Match the room, then compare 5-year cost",
        body: "A unit that barely meets CADR on paper can still be expensive if filters are short-lived or the motor draws more power. The matcher below keeps only ENERGY STAR certified models that meet the smoke CADR target, then ranks them by estimated 5-year cost.",
      },
    ],
  },
  {
    slug: "allergies-and-pets",
    title: "Air purifier sizing for allergies and pets",
    description:
      "Calculate the smoke CADR needed for allergies and pet dander at the 4.8 ACH AHAM/EPA benchmark, then compare certified models.",
    eyebrow: "Use case",
    achPreset: "allergies",
    squareFeet: 300,
    dailyHours: 24,
    sections: [
      {
        heading: "The 4.8 ACH benchmark",
        body: "AHAM room-size ratings, and the ENERGY STAR room-size figure derived from smoke CADR × 1.55, assume about 4.8 air changes per hour in a room with 8-foot ceilings. That is the default target on this site for allergies and pets.",
      },
      {
        heading: "Dander, pollen, and fine particles",
        body: "Pet dander and pollen are larger than smoke particles, so pollen CADR is useful context. Smoke CADR is still the conservative sizing number because it is the hardest particle class in the AHAM test and tracks fine-particle cleaning.",
      },
      {
        heading: "Filters are part of the allergy plan",
        body: "A correctly sized purifier only helps if the filter is changed on time. The 5-year cost view includes estimated replacement-filter spend so a cheap unit with frequent, costly filters does not look like a bargain.",
      },
    ],
  },
  {
    slug: "bedroom",
    title: "Bedroom air purifier CADR calculator",
    description:
      "Size a bedroom air purifier from room dimensions, target ACH, and overnight runtime, then compare 5-year cost.",
    eyebrow: "Use case",
    achPreset: "allergies",
    squareFeet: 150,
    dailyHours: 24,
    sections: [
      {
        heading: "Bedrooms are smaller, but runtime is long",
        body: "A 150 sq ft bedroom with 8-foot ceilings needs less CADR than a living room, but many people run a purifier overnight or all day. Electricity cost scales with daily hours, so a quiet, efficient unit can win even if the sticker price is higher.",
      },
      {
        heading: "Start with the 4.8 ACH allergy target",
        body: "For sleep and allergy control, this guide starts at 4.8 ACH. Raise the target if wildfire smoke is the main concern, or lower it for general clean air. Ceiling height still matters: a 10-foot ceiling increases volume by 25% versus 8 feet.",
      },
      {
        heading: "Check certified room size against your floor area",
        body: "ENERGY STAR lists a certified room size based on smoke CADR. Use that as a quick screen, then confirm with the volume-based CADR formula if your ceilings are not 8 feet.",
      },
    ],
  },
];

export function getGuide(slug: string): GuidePage | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

export function roomSizeSlug(squareFeet: number): string {
  return `${squareFeet}-sq-ft`;
}

export function parseRoomSizeSlug(slug: string): number | null {
  const match = slug.match(/^(\d+)-sq-ft$/);
  if (!match) return null;
  const value = Number(match[1]);
  return ROOM_SIZES.includes(value as RoomSize) ? value : null;
}
