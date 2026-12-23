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
import { formatCadr, formatMoney, formatNumber } from "@/lib/format";

function ModelLink({ slug }: { slug: string }) {
  const model = requireModel(slug);
  return <Link href={`/models/${model.slug}`}>{modelTitle(model)}</Link>;
}

function PairTable({ a, b }: { a: string; b: string }) {
  const left = requireModel(a);
  const right = requireModel(b);
  const leftCost = catalogCost(left);
  const rightCost = catalogCost(right);
  const rows: Array<Array<string | number>> = [
    ["Smoke CADR", formatCadr(left.smokeCadr), formatCadr(right.smokeCadr)],
    [
      "Certified room size",
      `${formatNumber(left.roomSizeSqFt)} sq ft`,
      `${formatNumber(right.roomSizeSqFt)} sq ft`,
    ],
    [
      "Annual energy (ENERGY STAR)",
      `${formatNumber(left.annualKwh, 1)} kWh/yr`,
      `${formatNumber(right.annualKwh, 1)} kWh/yr`,
    ],
    [
      "Ozone (ENERGY STAR)",
      `${formatNumber(left.ozonePpb ?? 0, 1)} ppb`,
      `${formatNumber(right.ozonePpb ?? 0, 1)} ppb`,
    ],
    [
      "Est. filter price / interval",
      `${formatMoney(left.estimatedFilterPrice)} / ${left.estimatedFilterMonths} mo`,
      `${formatMoney(right.estimatedFilterPrice)} / ${right.estimatedFilterMonths} mo`,
    ],
    ["Est. upfront price", formatMoney(leftCost.upfront), formatMoney(rightCost.upfront)],
    ["5-year filters", formatMoney(leftCost.filters5yr), formatMoney(rightCost.filters5yr)],
    [
      "5-year electricity",
      formatMoney(leftCost.electricity5yr),
      formatMoney(rightCost.electricity5yr),
    ],
    ["5-year total", formatMoney(leftCost.total5yr), formatMoney(rightCost.total5yr)],
  ];
  return (
    <ArticleTable
      caption={`Estimated 5-year cost at $${ARTICLE_RATE.toFixed(2)}/kWh and ${ARTICLE_HOURS} hours/day. Prices and filter intervals are estimates.`}
      headers={["Spec", modelTitle(left), modelTitle(right)]}
      rows={rows}
    />
  );
}

export function CowayVsBlueairArticle() {
  const p411 = requireModel("blueair-pure-411");
  const a100 = requireModel("coway-airmega-100");
  const b311 = requireModel("blueair-311i-max");
  const ap = requireModel("coway-ap-1523d");
  const b211i = requireModel("blueair-211i-max");
  const c450 = requireModel("coway-airmega-450");
  const sp4i = requireModel("blueair-signature-sp4i");
  const ultra = requireModel("coway-ultra-ap-3018b");
  const b211 = requireModel("blueair-pure-211-plus");
  const c350 = requireModel("coway-airmega-350");
  const cost = (slug: string) => catalogCost(requireModel(slug));

  const coway = MODELS.filter((model) => model.brand === "Coway");
  const blueair = MODELS.filter((model) => model.brand === "Blueair");
  const brandRows = [...blueair, ...coway]
    .sort(
      (left, right) =>
        left.brand.localeCompare(right.brand) ||
        left.roomSizeSqFt - right.roomSizeSqFt,
    )
    .map((model) => {
      const modelCost = catalogCost(model);
      return [
        model.brand,
        modelTitle(model),
        `${formatNumber(model.roomSizeSqFt)} sq ft`,
        formatCadr(model.smokeCadr),
        `${formatNumber(model.annualKwh, 1)} kWh/yr`,
        `${formatNumber(model.ozonePpb ?? 0, 1)} ppb`,
        `${formatMoney(model.estimatedFilterPrice)} / ${model.estimatedFilterMonths} mo`,
        formatMoney(modelCost.upfront),
        formatMoney(modelCost.filters5yr),
        formatMoney(modelCost.electricity5yr),
        formatMoney(modelCost.total5yr),
      ];
    });

  return (
    <div className="article-body">
      <p>
        Coway and Blueair are the two largest brands in this catalog:{" "}
        {coway.length} Coway models and {blueair.length} Blueair models, all
        ENERGY STAR certified under the V3.0 room air cleaner specification.
        Which brand costs less to own depends on the size class. In small and
        mid-size rooms the Coway estimates come out lower over five years; in
        large rooms the Blueair estimates do. All costs below assume $
        {ARTICLE_RATE.toFixed(2)}/kWh and {ARTICLE_HOURS} hours a day, and street
        prices, filter prices, and filter intervals are estimates.
      </p>

      <h2>The short answer</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <article className="card p-5">
          <p className="eyebrow">Small rooms</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            <ModelLink slug={p411.slug} /> vs <ModelLink slug={a100.slug} />. The
            Blueair is{" "}
            {formatMoney(cost(a100.slug).upfront - cost(p411.slug).upfront)}{" "}
            cheaper upfront, but its estimated 5-year total is{" "}
            {formatMoney(cost(p411.slug).total5yr)} versus{" "}
            {formatMoney(cost(a100.slug).total5yr)} for the Coway,{" "}
            {formatMoney(cost(p411.slug).total5yr - cost(a100.slug).total5yr)}{" "}
            more.
          </p>
        </article>
        <article className="card p-5">
          <p className="eyebrow">Mid-size rooms</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            <ModelLink slug={b311.slug} /> vs <ModelLink slug={ap.slug} />. Both
            are estimated at {formatMoney(cost(b311.slug).upfront)} upfront, but
            the 5-year totals are {formatMoney(cost(b311.slug).total5yr)} and{" "}
            {formatMoney(cost(ap.slug).total5yr)}. The Blueair costs{" "}
            {formatMoney(cost(b311.slug).total5yr - cost(ap.slug).total5yr)} more
            to own.
          </p>
        </article>
        <article className="card p-5">
          <p className="eyebrow">Large rooms</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            <ModelLink slug={b211i.slug} /> vs <ModelLink slug={c450.slug} />.
            Both list {formatCadr(b211i.smokeCadr)} smoke CADR and a{" "}
            {formatNumber(b211i.roomSizeSqFt)} sq ft certified room size. The
            Blueair is{" "}
            {formatMoney(cost(c450.slug).upfront - cost(b211i.slug).upfront)}{" "}
            cheaper upfront and{" "}
            {formatMoney(cost(c450.slug).total5yr - cost(b211i.slug).total5yr)}{" "}
            cheaper over five years ({formatMoney(cost(b211i.slug).total5yr)} vs{" "}
            {formatMoney(cost(c450.slug).total5yr)}).
          </p>
        </article>
      </div>

      <h2>Small rooms: Blueair Pure 411 vs Coway Airmega 100</h2>
      <PairTable a={p411.slug} b={a100.slug} />
      <p>
        The <ModelLink slug={p411.slug} /> has the lowest ENERGY STAR annual
        energy use in the whole catalog ({formatNumber(p411.annualKwh, 1)}{" "}
        kWh/yr), which keeps its 5-year electricity estimate at{" "}
        {formatMoney(cost(p411.slug).electricity5yr)}. Its estimated{" "}
        {p411.estimatedFilterMonths}-month filter interval means{" "}
        {cost(p411.slug).filterReplacements} replacements in five years, or{" "}
        {formatMoney(cost(p411.slug).filters5yr)} in filters, against{" "}
        {formatMoney(cost(a100.slug).filters5yr)} for the Coway. Both meet the 96
        CFM smoke CADR target for a{" "}
        <Link href="/room-size/150-sq-ft">150 sq ft room</Link> at 4.8 ACH and
        8-foot ceilings.
      </p>

      <h2>Mid-size rooms: Blueair Blue Pure 311i Max vs Coway AP-1523D</h2>
      <PairTable a={b311.slug} b={ap.slug} />
      <p>
        Both filters are estimated at {formatMoney(b311.estimatedFilterPrice)},
        so the difference is the interval:{" "}
        {cost(b311.slug).filterReplacements} replacements for the Blueair and{" "}
        {cost(ap.slug).filterReplacements} for the Coway, a{" "}
        {formatMoney(cost(b311.slug).filters5yr - cost(ap.slug).filters5yr)}{" "}
        filter gap. The Blueair uses less energy, saving{" "}
        {formatMoney(
          cost(ap.slug).electricity5yr - cost(b311.slug).electricity5yr,
        )}{" "}
        in estimated electricity over five years, which offsets only part of the
        filter gap. Both clear the 192 CFM target for a{" "}
        <Link href="/room-size/300-sq-ft">300 sq ft room</Link> and the 256 CFM
        target for a 400 sq ft room at 4.8 ACH.
      </p>

      <h2>Large rooms: Blueair Blue Pure 211i Max vs Coway Airmega 450</h2>
      <PairTable a={b211i.slug} b={c450.slug} />
      <p>
        This is the cleanest like-for-like pair in the catalog, because both
        models list the same smoke CADR and certified room size. Here the Blueair
        estimate is lower in every cost column:{" "}
        {formatMoney(cost(c450.slug).upfront - cost(b211i.slug).upfront)} less
        upfront,{" "}
        {formatMoney(cost(c450.slug).filters5yr - cost(b211i.slug).filters5yr)}{" "}
        less in filters, and{" "}
        {formatMoney(
          cost(c450.slug).electricity5yr - cost(b211i.slug).electricity5yr,
        )}{" "}
        less in electricity. Its estimated {b211i.estimatedFilterMonths}-month
        interval means {cost(b211i.slug).filterReplacements} replacements,
        compared with {cost(c450.slug).filterReplacements} for the Coway, but the
        lower estimated filter price still leaves it{" "}
        {formatMoney(cost(c450.slug).filters5yr - cost(b211i.slug).filters5yr)}{" "}
        ahead on filters.
      </p>
      <p>
        Two other large-room comparisons point the same way. The{" "}
        <ModelLink slug={sp4i.slug} /> ({formatCadr(sp4i.smokeCadr)},{" "}
        {formatNumber(sp4i.roomSizeSqFt)} sq ft) has an estimated 5-year total of{" "}
        {formatMoney(cost(sp4i.slug).total5yr)},{" "}
        {formatMoney(cost(c450.slug).total5yr - cost(sp4i.slug).total5yr)} less
        than the Coway Airmega 450. The Blueair Blue Pure 211i Max is{" "}
        {formatMoney(cost(ultra.slug).total5yr - cost(b211i.slug).total5yr)} less
        over five years than the <ModelLink slug={ultra.slug} /> (
        {formatCadr(ultra.smokeCadr)}, {formatNumber(ultra.roomSizeSqFt)} sq ft,{" "}
        {formatMoney(cost(ultra.slug).total5yr)}).
      </p>

      <h2>One near tie: Blueair Pure 211+ vs Coway Airmega 350</h2>
      <p>
        The <ModelLink slug={b211.slug} /> ({formatCadr(b211.smokeCadr)},{" "}
        {formatNumber(b211.roomSizeSqFt)} sq ft) is estimated at{" "}
        {formatMoney(cost(b211.slug).upfront)} upfront,{" "}
        {formatMoney(cost(c350.slug).upfront - cost(b211.slug).upfront)} less
        than the <ModelLink slug={c350.slug} /> ({formatCadr(c350.smokeCadr)},{" "}
        {formatNumber(c350.roomSizeSqFt)} sq ft) at{" "}
        {formatMoney(cost(c350.slug).upfront)}. Over five years the gap nearly
        disappears: {formatMoney(cost(b211.slug).total5yr)} for the Blueair and{" "}
        {formatMoney(cost(c350.slug).total5yr)} for the Coway. The Blueair’s
        estimated {formatMoney(b211.estimatedFilterPrice)} filter every{" "}
        {b211.estimatedFilterMonths} months (
        {formatMoney(cost(b211.slug).filters5yr)} over five years) uses up most
        of its upfront advantage.
      </p>

      <h2>Ozone is the other brand difference</h2>
      <p>
        ENERGY STAR lists 0.0 ppb ozone for all {coway.length} Coway models in
        this catalog. All {blueair.length} Blueair models are listed above 0 ppb:{" "}
        {blueair
          .slice()
          .sort((left, right) => (left.ozonePpb ?? 0) - (right.ozonePpb ?? 0))
          .map(
            (model) =>
              `${formatNumber(model.ozonePpb ?? 0, 1)} ppb (${model.name})`,
          )
          .join(", ")}
        . If a 0.0 ppb listing matters to you, weigh it alongside cost.
      </p>

      <h2>All Coway and Blueair models in this catalog</h2>
      <ArticleTable
        caption={`Estimated 5-year true cost at $${ARTICLE_RATE.toFixed(2)}/kWh and ${ARTICLE_HOURS} hours/day. CADR, room size, kWh, and ozone are ENERGY STAR figures; prices are estimates.`}
        headers={[
          "Brand",
          "Model",
          "Certified room size",
          "Smoke CADR",
          "Annual energy",
          "Ozone",
          "Est. filter / interval",
          "Est. upfront",
          "5-year filters",
          "5-year electricity",
          "5-year total",
        ]}
        rows={brandRows}
      />

      <h2>Check current prices</h2>
      <div className="card mt-4 grid gap-5 p-5 md:p-6">
        <RetailerButtons query={b211i.searchQuery} />
        <RetailerButtons query={c450.searchQuery} />
        <RetailerButtons query={ap.searchQuery} />
        <RetailerButtons query={b311.searchQuery} />
      </div>

      <p>
        To compare these models for your own room size, electricity rate, or
        runtime, use the <Link href="/#calculator">5-year cost calculator</Link>.
        For a Coway vs Levoit comparison at 300 sq ft, see the{" "}
        <Link href="/guides/300-sq-ft-five-year-value">
          300 sq ft 5-year cost comparison
        </Link>
        .
      </p>
    </div>
  );
}
