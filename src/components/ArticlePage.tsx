import Link from "next/link";
import { GuideCover } from "@/components/GuideCover";
import { CoverageArticle } from "@/components/articles/CoverageArticle";
import { CowayVsBlueairArticle } from "@/components/articles/CowayVsBlueairArticle";
import { FilterCostArticle } from "@/components/articles/FilterCostArticle";
import { HiddenCostArticle } from "@/components/articles/HiddenCostArticle";
import { SmallRoomArticle } from "@/components/articles/SmallRoomArticle";
import { ValuePicksArticle } from "@/components/articles/ValuePicksArticle";
import { ARTICLES, type ArticleMeta } from "@/lib/articles";

const CALLOUTS: Record<string, { label: string; value: string; note: string }[]> = {
  "why-1500-sq-ft-coverage-is-misleading": [
    { label: "1 ACH coverage", value: "CADR × 7.5", note: "Typical marketing math" },
    { label: "4.8 ACH sizing", value: "CADR × 1.56", note: "AHAM / ENERGY STAR rate" },
    { label: "Coverage gap", value: "~5×", note: "Same CADR, smaller real room" },
  ],
  "hidden-cost-of-cheap-air-purifiers": [
    { label: "What to compare", value: "5-year total", note: "Unit + filters + electricity" },
    { label: "Duty cycle", value: "24 h/day", note: "Article default runtime" },
    { label: "Power rate", value: "$0.16/kWh", note: "Used in the tables below" },
  ],
  "300-sq-ft-five-year-value": [
    { label: "Room", value: "300 sq ft", note: "8 ft ceilings" },
    { label: "Target", value: "192 CFM", note: "4.8 ACH smoke CADR" },
    { label: "Ranking", value: "5-year cost", note: "ENERGY STAR models that meet" },
  ],
  "air-purifier-replacement-filter-cost": [
    { label: "Catalog", value: "40 models", note: "ENERGY STAR V3.0 room air cleaners" },
    { label: "Counted changes", value: "ceil(60 ÷ mo) − 1", note: "Starter filter is excluded" },
    { label: "Duty cycle", value: "24 h/day", note: "Used for 5-year totals" },
  ],
  "coway-vs-blueair-5-year-cost": [
    { label: "Coway", value: "12 models", note: "ENERGY STAR ozone listed at 0.0 ppb" },
    { label: "Blueair", value: "8 models", note: "Ozone listed above 0 ppb" },
    { label: "Compare", value: "5-year cost", note: "Small, mid-size, and large rooms" },
  ],
  "dorm-small-bedroom-nursery-air-purifier": [
    { label: "Rooms", value: "120–200 sq ft", note: "Dorm, bedroom, and nursery sizes" },
    { label: "Target", value: "4.8 ACH", note: "8 ft ceilings, smoke CADR" },
    { label: "Ranking", value: "5-year cost", note: "ENERGY STAR models that meet" },
  ],
};

export function ArticlePage({ article }: { article: ArticleMeta }) {
  const callouts = CALLOUTS[article.slug] ?? [];

  return (
    <main className="article wrap page-hero pb-12">
      <GuideCover slug={article.slug} />
      <p className="eyebrow mt-6">{article.eyebrow}</p>
      <h1 className="serif mt-2 max-w-4xl text-4xl tracking-tight md:text-5xl">
        {article.title}
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-7 text-muted">{article.description}</p>
      <p className="mt-3 text-sm text-muted">
        Numbers below are calculated from the bundled ENERGY STAR V3.0 catalog.
        Street prices and filter costs are estimates.
      </p>
      {callouts.length > 0 ? (
        <div className="stat-callout md:grid-cols-3">
          {callouts.map((item) => (
            <div key={item.label} className="stat-callout-item">
              <p className="text-xs font-bold uppercase tracking-wide text-muted">{item.label}</p>
              <p className="serif num mt-2 text-3xl">{item.value}</p>
              <p className="mt-1 text-sm text-muted">{item.note}</p>
            </div>
          ))}
        </div>
      ) : null}
      {article.slug === "why-1500-sq-ft-coverage-is-misleading" ? (
        <CoverageArticle />
      ) : null}
      {article.slug === "hidden-cost-of-cheap-air-purifiers" ? (
        <HiddenCostArticle />
      ) : null}
      {article.slug === "300-sq-ft-five-year-value" ? <ValuePicksArticle /> : null}
      {article.slug === "air-purifier-replacement-filter-cost" ? (
        <FilterCostArticle />
      ) : null}
      {article.slug === "coway-vs-blueair-5-year-cost" ? (
        <CowayVsBlueairArticle />
      ) : null}
      {article.slug === "dorm-small-bedroom-nursery-air-purifier" ? (
        <SmallRoomArticle />
      ) : null}
      <aside className="card mt-10 p-5 md:p-6">
        <p className="eyebrow">Keep reading</p>
        <ul className="mt-3 space-y-2 text-sm">
          {ARTICLES.filter((item) => item.slug !== article.slug).map((item) => (
            <li key={item.slug}>
              <Link href={`/guides/${item.slug}`}>{item.title}</Link>
            </li>
          ))}
          <li>
            <Link href="/#calculator">Open the CADR and 5-year cost calculator</Link>
          </li>
        </ul>
      </aside>
    </main>
  );
}
