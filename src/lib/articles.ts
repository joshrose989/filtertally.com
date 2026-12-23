import {
  DEFAULT_INPUT,
  calculateCost,
  calculateRoom,
  inputFromSquareFeet,
} from "./calc";
import { getModel, modelTitle } from "./catalog";
import type { AirCleaner, CostBreakdown } from "./types";

export const ARTICLE_RATE = DEFAULT_INPUT.electricityRate;
export const ARTICLE_HOURS = DEFAULT_INPUT.dailyHours;
export const ARTICLE_HEIGHT_FT = 8;

export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
}

export const ARTICLES: ArticleMeta[] = [
  {
    slug: "why-1500-sq-ft-coverage-is-misleading",
    title:
      'Why "Covers 1,500 Sq Ft" Air Purifiers Are Misleading (1 ACH vs. 4.8 ACH Explained)',
    description:
      "Brand coverage claims often assume 1 air change per hour. AHAM and ENERGY STAR room sizing use about 4.8 ACH. Compare real certified models both ways.",
    eyebrow: "Sizing guide",
  },
  {
    slug: "hidden-cost-of-cheap-air-purifiers",
    title: "The Hidden Cost of Cheap Air Purifiers: 5-Year True Cost Breakdown",
    description:
      "A lower sticker price can lose over five years once replacement filters and electricity are included. See real ENERGY STAR models from this catalog.",
    eyebrow: "Ownership cost",
  },
  {
    slug: "300-sq-ft-five-year-value",
    title: "300 Sq Ft 5-Year Cost Comparison: Coway, Levoit, and Top Value Picks",
    description:
      "Side-by-side CADR, annual kWh, estimated upfront price, and 5-year true cost for popular certified models that can serve a 300 sq ft room.",
    eyebrow: "Head-to-head",
  },
];

export function getArticle(slug: string): ArticleMeta | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function requireModel(slug: string): AirCleaner {
  const model = getModel(slug);
  if (!model) {
    throw new Error(`Article model missing from catalog: ${slug}`);
  }
  return model;
}

/** Floor area a smoke CADR can serve at a chosen ACH and ceiling height. */
export function coverageSqFt(
  smokeCadr: number,
  ach: number,
  heightFt = ARTICLE_HEIGHT_FT,
): number {
  return (smokeCadr * 60) / (ach * heightFt);
}

export function catalogCost(model: AirCleaner): CostBreakdown {
  const room = calculateRoom({
    ...DEFAULT_INPUT,
    sizeMode: "area",
    squareFeet: 300,
    heightFt: ARTICLE_HEIGHT_FT,
    electricityRate: ARTICLE_RATE,
    dailyHours: ARTICLE_HOURS,
    achPreset: "allergies",
  });
  return calculateCost(model, room, ARTICLE_RATE, ARTICLE_HOURS);
}

export function room300() {
  return calculateRoom(
    inputFromSquareFeet(300, {
      heightFt: ARTICLE_HEIGHT_FT,
      electricityRate: ARTICLE_RATE,
      dailyHours: ARTICLE_HOURS,
      achPreset: "allergies",
    }),
  );
}

export function articleModelLabel(slug: string): string {
  return modelTitle(requireModel(slug));
}
