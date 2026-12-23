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
  adjustedAnnualKwh,
  calculateRoom,
  deliveredAch,
  inputFromSquareFeet,
} from "@/lib/calc";
import { formatCadr, formatMoney, formatNumber } from "@/lib/format";
import type { AirCleaner } from "@/lib/types";

function ModelLink({ slug }: { slug: string }) {
  const model = requireModel(slug);
  return <Link href={`/models/${model.slug}`}>{modelTitle(model)}</Link>;
}

function room(
  squareFeet: number,
  achPreset: "allergies" | "wildfire" = "allergies",
) {
  return calculateRoom(
    inputFromSquareFeet(squareFeet, { achPreset, heightFt: 8 }),
  );
}

function meeting(
  squareFeet: number,
  achPreset: "allergies" | "wildfire" = "allergies",
) {
  const target = room(squareFeet, achPreset);
  return MODELS.filter(
    (model) => model.smokeCadr + 1e-9 >= target.requiredSmokeCadr,
  ).sort((a, b) => catalogCost(a).total5yr - catalogCost(b).total5yr);
}

function RankTable({ squareFeet }: { squareFeet: number }) {
  const rows = meeting(squareFeet)
    .slice(0, 5)
    .map((model) => {
      const cost = catalogCost(model);
      return [
        modelTitle(model),
        formatCadr(model.smokeCadr),
        `${formatNumber(model.roomSizeSqFt)} sq ft`,
        `${formatNumber(model.ozonePpb ?? 0, 1)} ppb`,
        formatMoney(cost.upfront),
        formatMoney(cost.filters5yr),
        formatMoney(cost.electricity5yr),
        formatMoney(cost.total5yr),
      ];
    });
  return (
    <ArticleTable
      caption={`Lowest estimated 5-year cost among ENERGY STAR models that meet the ${squareFeet} sq ft, 4.8 ACH target. Prices are estimates.`}
      headers={[
        "Model",
        "Smoke CADR",
        "Certified room size",
        "Ozone",
        "Est. upfront",
        "5-year filters",
        "5-year electricity",
        "5-year total",
      ]}
      rows={rows}
    />
  );
}

export function SmallRoomArticle() {
  const sizes = [120, 150, 200];
  const reqRows = sizes.map((size) => [
    `${size} sq ft`,
    `${formatNumber(room(size).volumeCuFt)} cu ft`,
    formatCadr(room(size).requiredSmokeCadr),
    formatCadr(room(size, "wildfire").requiredSmokeCadr),
  ]);
  const compact = [
    "coway-airmega-50",
    "honeywell-hpa120",
    "levoit-sprout",
    "blueair-pure-411",
    "coway-airmega-100",
  ].map(requireModel);
  const compactRows = compact.map((model: AirCleaner) => [
    modelTitle(model),
    `${formatNumber(model.roomSizeSqFt)} sq ft`,
    formatCadr(model.smokeCadr),
    ...sizes.map((size) =>
      formatNumber(deliveredAch(model.smokeCadr, size * 8), 2),
    ),
  ]);
  const sprout = requireModel("levoit-sprout");
  const a100 = requireModel("coway-airmega-100");
  const e300 = requireModel("levoit-eleva-300x");
  const p411 = requireModel("blueair-pure-411");
  const a50 = requireModel("coway-airmega-50");
  const hpa120 = requireModel("honeywell-hpa120");
  const eleva320 = requireModel("levoit-eleva-320");
  const hpa4300 = requireModel("honeywell-hpa4300b");
  const b411i = requireModel("blueair-411i-max");
  const b511i = requireModel("blueair-511i-max");
  const winix = requireModel("winix-c610");
  const zero = MODELS.filter((model) => model.ozonePpb === 0).length;
  const elecYear = (model: AirCleaner) =>
    adjustedAnnualKwh(model.annualKwh, ARTICLE_HOURS) * ARTICLE_RATE;
  const cheapestUpfront = [...MODELS].sort(
    (a, b) => a.estimatedStreetPrice - b.estimatedStreetPrice,
  )[0];
  const wildfire150 = meeting(150, "wildfire")[0];

  return (
    <div className="article-body">
      <p>
        Small rooms do not need a large purifier, but a compact model can still
        fall short of the 4.8 ACH allergy benchmark. This guide checks the{" "}
        {MODELS.length} ENERGY STAR certified models in this catalog against 120,
        150, and 200 sq ft rooms and ranks the ones that fit by estimated 5-year
        cost. Costs assume ${ARTICLE_RATE.toFixed(2)}/kWh and {ARTICLE_HOURS}{" "}
        hours a day, and street prices, filter prices, and filter intervals are
        estimates.
      </p>

      <h2>How much smoke CADR a small room needs</h2>
      <p>
        Required smoke CADR = (floor area × ceiling height × target ACH) ÷ 60.
      </p>
      <ArticleTable
        caption="Required smoke CADR at 8-foot ceilings."
        headers={[
          "Room (8 ft ceilings)",
          "Volume",
          "4.8 ACH target",
          "6.0 ACH smoke target",
        ]}
        rows={reqRows}
      />
      <p>
        There is no 200 sq ft room-size page yet; the{" "}
        <Link href="/#calculator">calculator</Link> can be set to 200 sq ft
        directly.
      </p>

      <h2>Compact models that fall short at 4.8 ACH</h2>
      <ArticleTable
        caption="Delivered ACH = smoke CADR × 60 ÷ room volume, at 8-foot ceilings."
        headers={[
          "Model",
          "Certified room size",
          "Smoke CADR",
          "ACH in 120 sq ft",
          "ACH in 150 sq ft",
          "ACH in 200 sq ft",
        ]}
        rows={compactRows}
      />
      <p>
        The <ModelLink slug={a50.slug} /> and <ModelLink slug={hpa120.slug} />{" "}
        have the lowest estimated 5-year totals in the catalog (
        {formatMoney(catalogCost(a50).total5yr)} and{" "}
        {formatMoney(catalogCost(hpa120).total5yr)}), but neither reaches{" "}
        {formatCadr(room(120).requiredSmokeCadr)}, so neither meets the 4.8 ACH
        target even in a 120 sq ft room. The <ModelLink slug={sprout.slug} />{" "}
        meets it in a 120 sq ft room but delivers{" "}
        {formatNumber(deliveredAch(sprout.smokeCadr, 1200), 2)} ACH in a 150 sq
        ft room. The <ModelLink slug={a100.slug} /> meets 4.8 ACH in 120 and 150
        sq ft rooms, but delivers{" "}
        {formatNumber(deliveredAch(a100.smokeCadr, 1600), 2)} ACH in a 200 sq ft
        room. Check the certified room size against your actual floor area before
        buying on price.
      </p>

      <h2>120 sq ft dorm room or small nursery</h2>
      <p>
        {meeting(120).length} models meet{" "}
        {formatCadr(room(120).requiredSmokeCadr)}. Ranked by estimated 5-year
        cost, the lowest are:
      </p>
      <RankTable squareFeet={120} />
      <p>
        The <ModelLink slug={sprout.slug} /> has the lowest estimated upfront
        price in the catalog ({formatMoney(sprout.estimatedStreetPrice)}) and the
        lowest estimated 5-year total among models that meet this target (
        {formatMoney(catalogCost(sprout).total5yr)}).
        {cheapestUpfront.slug !== sprout.slug
          ? ` Note: the lowest upfront price is now ${modelTitle(cheapestUpfront)}.`
          : ""}{" "}
        Its estimated filter interval is {sprout.estimatedFilterMonths} months,
        so filters add {formatMoney(catalogCost(sprout).filters5yr)} over five
        years.
      </p>

      <h2>150 sq ft bedroom</h2>
      <p>
        {meeting(150).length} models meet{" "}
        {formatCadr(room(150).requiredSmokeCadr)}. Ranked by estimated 5-year
        cost:
      </p>
      <RankTable squareFeet={150} />
      <p>
        The <ModelLink slug={a100.slug} /> has the lowest estimated 5-year total
        at {formatMoney(catalogCost(a100).total5yr)}, helped by an estimated{" "}
        {formatMoney(a100.estimatedFilterPrice)} filter every{" "}
        {a100.estimatedFilterMonths} months. The <ModelLink slug={e300.slug} />{" "}
        is the cheapest upfront of these five at{" "}
        {formatMoney(catalogCost(e300).upfront)}, and its{" "}
        {formatCadr(e300.smokeCadr)} leaves headroom for a larger room.
      </p>
      <p>
        For smoke, a 150 sq ft room at 6.0 ACH needs{" "}
        {formatCadr(room(150, "wildfire").requiredSmokeCadr)}. The Coway Airmega
        100 ({formatCadr(a100.smokeCadr)}) and Blueair Pure 411 (
        {formatCadr(p411.smokeCadr)}) do not meet that higher target. The lowest
        estimated 5-year total among models that do is the{" "}
        <ModelLink slug={wildfire150.slug} /> at{" "}
        {formatMoney(catalogCost(wildfire150).total5yr)}.
      </p>

      <h2>200 sq ft bedroom or nursery</h2>
      <p>
        {meeting(200).length} models meet{" "}
        {formatCadr(room(200).requiredSmokeCadr)}. Ranked by estimated 5-year
        cost:
      </p>
      <RankTable squareFeet={200} />
      <p>
        At 6.0 ACH for smoke, a 200 sq ft room needs{" "}
        {formatCadr(room(200, "wildfire").requiredSmokeCadr)}. The Blueair Blue
        Pure 411i Max ({formatCadr(b411i.smokeCadr)}) and Blueair Blue Pure 511i
        Max ({formatCadr(b511i.smokeCadr)}) meet the 4.8 ACH target but not the
        6.0 ACH smoke target.
      </p>

      <h2>Electricity for 24/7 running</h2>
      <p>
        Small units use little power. At ${ARTICLE_RATE.toFixed(2)}/kWh and{" "}
        {ARTICLE_HOURS} hours a day, estimated annual electricity is{" "}
        {formatMoney(elecYear(sprout))} for the Levoit Sprout (
        {formatNumber(sprout.annualKwh, 1)} kWh/yr ENERGY STAR figure),{" "}
        {formatMoney(elecYear(a100))} for the Coway Airmega 100 (
        {formatNumber(a100.annualKwh, 1)} kWh/yr), {formatMoney(elecYear(p411))}{" "}
        for the Blueair Pure 411 ({formatNumber(p411.annualKwh, 1)} kWh/yr), and{" "}
        {formatMoney(elecYear(e300))} for the Levoit Eleva 300X (
        {formatNumber(e300.annualKwh, 1)} kWh/yr). ENERGY STAR annual kWh assumes
        16 hours of active use per day, so the calculator multiplies it by 24/16
        for round-the-clock use.
      </p>

      <h2>Ozone listings for nurseries and bedrooms</h2>
      <p>
        ENERGY STAR lists ozone in ppb for each certified model. Among the models
        above, the Levoit Sprout, Coway Airmega 100, Levoit Eleva 300X, Levoit
        Eleva 320, and Honeywell HPA4300B are listed at{" "}
        {formatNumber(sprout.ozonePpb ?? 0, 1)},{" "}
        {formatNumber(a100.ozonePpb ?? 0, 1)},{" "}
        {formatNumber(e300.ozonePpb ?? 0, 1)},{" "}
        {formatNumber(eleva320.ozonePpb ?? 0, 1)}, and{" "}
        {formatNumber(hpa4300.ozonePpb ?? 0, 1)} ppb. The Blueair Pure 411 is
        listed at {formatNumber(p411.ozonePpb ?? 0, 1)} ppb, the Blueair Blue
        Pure 411i Max at {formatNumber(b411i.ozonePpb ?? 0, 1)} ppb, and the
        Winix C610 at {formatNumber(winix.ozonePpb ?? 0, 1)} ppb. Across the
        catalog, {zero} of {MODELS.length} models are listed at 0.0 ppb.
      </p>

      <h2>Check current prices</h2>
      <div className="card mt-4 grid gap-5 p-5 md:p-6">
        <RetailerButtons query={sprout.searchQuery} />
        <RetailerButtons query={a100.searchQuery} />
        <RetailerButtons query={e300.searchQuery} />
      </div>

      <p>
        For overnight runtime and ceiling height, use the{" "}
        <Link href="/guides/bedroom">bedroom CADR calculator guide</Link> or the{" "}
        <Link href="/room-size/150-sq-ft">150 sq ft room page</Link>. This guide
        does not compare noise levels, because the ENERGY STAR dataset used here
        does not include sound ratings.
      </p>
    </div>
  );
}
