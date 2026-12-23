import Link from "next/link";
import { ArticleTable } from "@/components/ArticleTable";
import { RetailerButtons } from "@/components/RetailerButtons";
import {
  ARTICLE_HOURS,
  ARTICLE_RATE,
  catalogCost,
  requireModel,
} from "@/lib/articles";
import { MODELS, modelTitle } from "@/lib/catalog";
import {
  calculateRoom,
  filterReplacementsInFiveYears,
  inputFromSquareFeet,
} from "@/lib/calc";
import { formatCadr, formatMoney, formatNumber } from "@/lib/format";
import type { AirCleaner } from "@/lib/types";

function filters5yr(model: AirCleaner): number {
  return (
    model.estimatedFilterPrice *
    filterReplacementsInFiveYears(model.estimatedFilterMonths)
  );
}

function ModelLink({ slug }: { slug: string }) {
  const model = requireModel(slug);
  return <Link href={`/models/${model.slug}`}>{modelTitle(model)}</Link>;
}

function lowestFilterForRoom(squareFeet: number) {
  const room = calculateRoom(inputFromSquareFeet(squareFeet));
  const meeting = MODELS.filter(
    (model) => model.smokeCadr + 1e-9 >= room.requiredSmokeCadr,
  );
  const best = [...meeting].sort(
    (a, b) =>
      filters5yr(a) - filters5yr(b) ||
      catalogCost(a).total5yr - catalogCost(b).total5yr,
  )[0];
  return { room, count: meeting.length, best };
}

export function FilterCostArticle() {
  const ranked = [...MODELS].sort(
    (a, b) =>
      filters5yr(a) - filters5yr(b) ||
      catalogCost(a).total5yr - catalogCost(b).total5yr,
  );
  const rows = ranked.map((model) => {
    const cost = catalogCost(model);
    return [
      modelTitle(model),
      `${formatNumber(model.roomSizeSqFt)} sq ft`,
      formatMoney(model.estimatedFilterPrice),
      `${model.estimatedFilterMonths} mo`,
      filterReplacementsInFiveYears(model.estimatedFilterMonths),
      formatMoney(cost.filters5yr),
      formatMoney(cost.filters5yr / 5),
      formatMoney(cost.upfront),
      formatMoney(cost.total5yr),
      `${Math.round((cost.filters5yr / cost.total5yr) * 100)}%`,
    ];
  });

  const intervals = [12, 9, 8, 6].map((months) => [
    `${months} months`,
    filterReplacementsInFiveYears(months),
    MODELS.filter((model) => model.estimatedFilterMonths === months).length,
  ]);

  const brands = [...new Set(MODELS.map((model) => model.brand))]
    .sort()
    .map((brand) => {
      const group = MODELS.filter((model) => model.brand === brand);
      const costs = group.map(filters5yr).sort((a, b) => a - b);
      const median =
        costs.length % 2
          ? costs[(costs.length - 1) / 2]
          : (costs[costs.length / 2 - 1] + costs[costs.length / 2]) / 2;
      const intervalsForBrand = [
        ...new Set(group.map((model) => model.estimatedFilterMonths)),
      ].sort((a, b) => a - b);
      return [
        brand,
        group.length,
        `${intervalsForBrand.join(", ")} mo`,
        formatMoney(costs[0]),
        formatMoney(median),
        formatMoney(costs[costs.length - 1]),
      ];
    });

  const roomRows = [150, 300, 500].map((size) => {
    const { room, count, best } = lowestFilterForRoom(size);
    return [
      `${size} sq ft`,
      formatCadr(room.requiredSmokeCadr),
      count,
      `${modelTitle(best)}: ${formatMoney(filters5yr(best))}`,
    ];
  });

  const allFilters = MODELS.map(filters5yr);
  const shares = MODELS.map(
    (model) => filters5yr(model) / catalogCost(model).total5yr,
  );
  const minShareModel = MODELS[shares.indexOf(Math.min(...shares))];
  const maxShareModel = MODELS[shares.indexOf(Math.max(...shares))];

  const medify = requireModel("medify-ma-40");
  const coway = requireModel("coway-ap-1523d");
  const sprout = requireModel("levoit-sprout");
  const a100 = requireModel("coway-airmega-100");
  const blueair311 = requireModel("blueair-311i-max");
  const winix = requireModel("winix-c610");

  return (
    <div className="article-body">
      <p>
        The price of a replacement filter matters less than how often you have to
        buy one. Across the {MODELS.length} ENERGY STAR certified room air
        cleaners in this catalog, estimated 5-year replacement-filter cost runs
        from {formatMoney(Math.min(...allFilters))} to{" "}
        {formatMoney(Math.max(...allFilters))}. Filter price and change interval
        are catalog estimates, and every figure below uses the site defaults: $
        {ARTICLE_RATE.toFixed(2)}/kWh and {ARTICLE_HOURS} hours a day.
      </p>

      <h2>How FilterTally counts 5-year filter cost</h2>
      <p>
        Each unit ships with a starter filter set. Over 60 months, the calculator
        counts only the replacements after that starter set, through the end of
        year 5: replacements = ceil(60 ÷ interval in months) − 1, and 5-year
        filter cost = estimated filter price × replacements. A 6-month filter is
        bought 9 times in five years, while a 12-month filter is bought 4 times.
      </p>
      <ArticleTable
        caption="Replacement filter changes counted over five years after the starter set."
        headers={[
          "Estimated change interval",
          "Replacements counted in 5 years",
          "Models in catalog",
        ]}
        rows={intervals}
      />

      <h2>Same filter price, different interval</h2>
      <p>
        The <ModelLink slug={medify.slug} /> and the{" "}
        <ModelLink slug={coway.slug} /> both have an estimated{" "}
        {formatMoney(medify.estimatedFilterPrice)} replacement filter. The Medify
        estimate changes it every {medify.estimatedFilterMonths} months (
        {filterReplacementsInFiveYears(medify.estimatedFilterMonths)}{" "}
        replacements, {formatMoney(filters5yr(medify))} over five years). The
        Coway estimate changes it every {coway.estimatedFilterMonths} months (
        {filterReplacementsInFiveYears(coway.estimatedFilterMonths)}{" "}
        replacements, {formatMoney(filters5yr(coway))}). The{" "}
        {formatMoney(filters5yr(medify) - filters5yr(coway))} gap comes from
        cadence alone. The <ModelLink slug={blueair311.slug} /> also has an
        estimated {formatMoney(blueair311.estimatedFilterPrice)} filter every{" "}
        {blueair311.estimatedFilterMonths} months, so its estimated 5-year filter
        cost is also {formatMoney(filters5yr(blueair311))}.
      </p>

      <h2>A cheap filter is not always a cheap filter habit</h2>
      <p>
        The <ModelLink slug={sprout.slug} /> has the lowest estimated filter
        price in the catalog at {formatMoney(sprout.estimatedFilterPrice)}, but
        its estimated interval is {sprout.estimatedFilterMonths} months, so{" "}
        {filterReplacementsInFiveYears(sprout.estimatedFilterMonths)}{" "}
        replacements add up to {formatMoney(filters5yr(sprout))}. The{" "}
        <ModelLink slug={a100.slug} /> has a higher estimated filter price of{" "}
        {formatMoney(a100.estimatedFilterPrice)}, but a{" "}
        {a100.estimatedFilterMonths}-month interval means{" "}
        {filterReplacementsInFiveYears(a100.estimatedFilterMonths)} replacements
        and {formatMoney(filters5yr(a100))} over five years.
      </p>

      <h2>Lowest estimated 5-year filter cost by room size</h2>
      <p>
        Filter cost should be compared among models that can actually serve the
        room. Required smoke CADR = (room volume × target ACH) ÷ 60, using
        8-foot ceilings and the 4.8 ACH allergy benchmark. See the{" "}
        <Link href="/room-size/150-sq-ft">150 sq ft</Link>,{" "}
        <Link href="/room-size/300-sq-ft">300 sq ft</Link>, and{" "}
        <Link href="/room-size/500-sq-ft">500 sq ft</Link> room pages.
      </p>
      <ArticleTable
        caption="Lowest estimated 5-year filter cost among models whose smoke CADR meets each room at 4.8 ACH and 8-foot ceilings."
        headers={[
          "Room",
          "Required smoke CADR",
          "Models that meet it",
          "Lowest estimated 5-year filter cost",
        ]}
        rows={roomRows}
      />

      <p>
        Low filter cost does not guarantee the lowest 5-year total, because
        electricity and purchase price also count. For 300 sq ft, the{" "}
        <ModelLink slug={winix.slug} /> is both the lowest estimated filter cost
        and the lowest estimated 5-year total (
        {formatMoney(catalogCost(winix).total5yr)}) among models that meet 192
        CFM.
      </p>

      <h2>Filter cost by brand</h2>
      <ArticleTable
        caption="Estimated 5-year replacement-filter cost by brand. Filter prices and intervals are estimates."
        headers={[
          "Brand",
          "Models in catalog",
          "Estimated intervals",
          "Lowest",
          "Median",
          "Highest",
        ]}
        rows={brands}
      />

      <h2>All {MODELS.length} models ranked by estimated 5-year filter cost</h2>
      <ArticleTable
        caption={`Estimated 5-year totals at $${ARTICLE_RATE.toFixed(2)}/kWh and ${ARTICLE_HOURS} hours/day. Filter prices and intervals are estimates; room size is the ENERGY STAR certified figure.`}
        headers={[
          "Model",
          "Certified room size",
          "Est. filter price",
          "Est. interval",
          "Replacements in 5 yrs",
          "5-year filters",
          "Filters per year",
          "Est. upfront",
          "5-year total",
          "Filters as share of 5-year total",
        ]}
        rows={rows}
      />
      <p>
        Replacement filters account for between{" "}
        {Math.round(Math.min(...shares) * 100)}% (
        <ModelLink slug={minShareModel.slug} />) and{" "}
        {Math.round(Math.max(...shares) * 100)}% (
        <ModelLink slug={maxShareModel.slug} />) of estimated 5-year cost across
        the catalog. See the <Link href="/models">full model list</Link> for each
        unit’s ENERGY STAR specs.
      </p>

      <h2>Check prices before you buy</h2>
      <p>
        Filter prices change, and third-party filters may differ from the
        estimates used here.
      </p>
      <div className="card mt-4 grid gap-5 p-5 md:p-6">
        <RetailerButtons query="Coway Airmega 100 replacement filter" />
        <RetailerButtons query="Winix C610 replacement filter" />
        <RetailerButtons query="Amazon Basics AP5110 replacement filter" />
      </div>

      <p>
        If your room is a different size, run the numbers in the{" "}
        <Link href="/#calculator">5-year cost calculator</Link>. For cases where
        a low sticker price loses over five years, see{" "}
        <Link href="/guides/hidden-cost-of-cheap-air-purifiers">
          The Hidden Cost of Cheap Air Purifiers
        </Link>
        .
      </p>
    </div>
  );
}
