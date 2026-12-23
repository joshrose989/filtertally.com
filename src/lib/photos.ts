export interface LifestylePhoto {
  src: string;
  alt: string;
}

export const PHOTOS = {
  family: {
    src: "/images/hero-family-living-room.jpg",
    alt: "Smiling parents and their young daughter relaxing together on a rug in a bright, sunlit living room.",
  },
  bedroom: {
    src: "/images/bedroom-fresh-air.jpg",
    alt: "Bright, airy modern bedroom with pale wood floors, indoor plants, and a large window looking out to trees.",
  },
  pets: {
    src: "/images/pets-living-room.jpg",
    alt: "Smiling mother holding her young son on a cream sofa in a sunlit living room with their dog resting behind them.",
  },
  living: {
    src: "/images/sunlit-home-plants.jpg",
    alt: "Sunlit living room with large windows, sheer curtains, lush houseplants, and teal cushions.",
  },
} as const satisfies Record<string, LifestylePhoto>;

export type PhotoKey = keyof typeof PHOTOS;

const COVER_BY_SLUG: Record<string, PhotoKey> = {
  "wildfire-smoke": "living",
  "allergies-and-pets": "pets",
  bedroom: "bedroom",
  "why-1500-sq-ft-coverage-is-misleading": "living",
  "hidden-cost-of-cheap-air-purifiers": "family",
  "300-sq-ft-five-year-value": "living",
  "air-purifier-replacement-filter-cost": "pets",
  "coway-vs-blueair-5-year-cost": "living",
  "dorm-small-bedroom-nursery-air-purifier": "bedroom",
};

export function coverForSlug(slug: string): LifestylePhoto {
  const key = COVER_BY_SLUG[slug] ?? "family";
  return PHOTOS[key];
}

export const ROOM_LIFESTYLE_CARDS = [
  {
    photo: PHOTOS.bedroom,
    eyebrow: "Bedrooms & Nurseries",
    title: "Quiet sleep-mode air for restful nights",
    body: "Size a compact purifier for a dorm, small bedroom, or nursery without overspending on CADR you will not use.",
    href: "/guides/dorm-small-bedroom-nursery-air-purifier",
    cta: "See bedroom and nursery picks",
  },
  {
    photo: PHOTOS.pets,
    eyebrow: "Families with Pets & Allergies",
    title: "Real HEPA performance, no surprise filter bills",
    body: "Match smoke CADR for dander and pollen, then compare five-year replacement-filter cost before you buy.",
    href: "/guides/air-purifier-replacement-filter-cost",
    cta: "Compare filter costs",
  },
  {
    photo: PHOTOS.living,
    eyebrow: "Living Rooms & Open Spaces",
    title: "High-CADR models for large sunlit rooms",
    body: "Open living rooms need more clean-air cycles. Compare certified models built to run 24/7 without a painful power bill.",
    href: "/guides/coway-vs-blueair-5-year-cost",
    cta: "Compare living-room models",
  },
] as const;
