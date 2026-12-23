import Link from "next/link";
import { ArticleTable } from "@/components/ArticleTable";
import {
  ARTICLE_HOURS,
  ARTICLE_RATE,
  catalogCost,
  requireModel,
} from "@/lib/articles";
import { modelTitle } from "@/lib/catalog";
import { formatCadr, formatMoney, formatNumber } from "@/lib/format";

const PAIRS = [
  ["amazon-basics-ap5110", "honeywell-hpa4300b"],
  ["medify-ma-40", "coway-ap-1523d"],
  ["medify-ma-40", "levoit-core-400s"],
] as const;

export function HiddenCostArticle() {
  const rows = [
    "amazon-basics-ap5110",
    "honeywell-hpa4300b",
    "medify-ma-40",
    "coway-ap-1523d",
    "levoit-core-400s",
    "winix-c610",
  ].map((slug) => {
    const model = requireModel(slug);
    const cost = catalogCost(model);
    return [
      modelTitle(model),
      formatCadr(model.smokeCadr),
      formatMoney(cost.upfront),
      formatMoney(cost.filters5yr),
      formatMoney(cost.electricity5yr),
      formatMoney(cost.total5yr),
    ];
  });

  return (
    <div className="article-body">
      <p>
        The cheapest air purifier on the shelf is not always the cheapest
        purifier to own. Replacement HEPA filters and electricity keep running
        after the first receipt. This catalog estimates those costs from each
        model’s ENERGY STAR annual kWh, plus labeled estimates for street price,
        filter price, and change interval.
      </p>
      <p>
        The figures below assume ${ARTICLE_RATE.toFixed(2)}/kWh and{" "}
        {ARTICLE_HOURS} hours a day. ENERGY STAR annual kWh assumes 16 hours of
        active use, so the calculator scales that figure to the chosen runtime.
        The unit ships with a starter filter; 5-year filter cost counts the
        replacements after that first set.
      </p>

      <h2>Three cases where the cheaper unit costs more</h2>
      {PAIRS.map(([cheapSlug, valueSlug]) => {
        const cheap = requireModel(cheapSlug);
        const value = requireModel(valueSlug);
        const cheapCost = catalogCost(cheap);
        const valueCost = catalogCost(value);
        const upfrontGap = valueCost.upfront - cheapCost.upfront;
        const fiveYearGap = cheapCost.total5yr - valueCost.total5yr;
        return (
          <p key={`${cheapSlug}-${valueSlug}`}>
            The{" "}
            <Link href={`/models/${cheap.slug}`}>{modelTitle(cheap)}</Link> is
            estimated at {formatMoney(cheapCost.upfront)} upfront,{" "}
            {formatMoney(upfrontGap)} less than the{" "}
            <Link href={`/models/${value.slug}`}>{modelTitle(value)}</Link> at{" "}
            {formatMoney(valueCost.upfront)}. Over five years the cheaper unit
            totals {formatMoney(cheapCost.total5yr)}, while the higher sticker
            price totals {formatMoney(valueCost.total5yr)}. The cheaper model
            costs {formatMoney(fiveYearGap)} more to own. Both meet the 192 CFM
            smoke CADR target for a 300 sq ft room at 4.8 ACH and 8-foot
            ceilings: {formatCadr(cheap.smokeCadr)} versus{" "}
            {formatCadr(value.smokeCadr)}.
          </p>
        );
      })}

      <ArticleTable
        caption={`Estimated 5-year true cost at $${ARTICLE_RATE.toFixed(2)}/kWh and ${ARTICLE_HOURS} hours/day. CADR and annual kWh are ENERGY STAR figures; prices and filter intervals are estimates.`}
        headers={[
          "Model",
          "Smoke CADR",
          "Upfront",
          "5-year filters",
          "5-year electricity",
          "5-year total",
        ]}
        rows={rows}
      />

      <h2>Where the extra cost comes from</h2>
      <p>
        The Medify MA-40 estimate uses a {formatMoney(requireModel("medify-ma-40").estimatedFilterPrice)}{" "}
        filter every {requireModel("medify-ma-40").estimatedFilterMonths} months.
        The Coway AP-1523D estimate uses a{" "}
        {formatMoney(requireModel("coway-ap-1523d").estimatedFilterPrice)} filter
        every {requireModel("coway-ap-1523d").estimatedFilterMonths} months.
        Filter cadence moves the 5-year total more than a modest difference in
        purchase price. Electricity still matters: ENERGY STAR lists the Amazon
        Basics AP5110-UL at{" "}
        {formatNumber(requireModel("amazon-basics-ap5110").annualKwh, 1)} kWh/yr
        and the Honeywell HPA4300B at{" "}
        {formatNumber(requireModel("honeywell-hpa4300b").annualKwh, 1)} kWh/yr.
      </p>
      <p>
        Run the same math for your room in the{" "}
        <Link href="/#calculator">5-year cost calculator</Link>, or open the{" "}
        <Link href="/room-size/300-sq-ft">300 sq ft room page</Link> to see
        which certified models meet that CADR target and which one currently
        ranks as the best 5-year value. The{" "}
        <Link href="/models/winix-c610">Winix C610</Link> is a useful check
        because its estimated upfront price is low and its 5-year total stays
        competitive among models that clear 192 CFM.
      </p>
    </div>
  );
}
