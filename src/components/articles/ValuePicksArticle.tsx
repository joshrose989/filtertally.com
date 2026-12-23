import Link from "next/link";
import { ArticleTable } from "@/components/ArticleTable";
import {
  ARTICLE_HOURS,
  ARTICLE_RATE,
  catalogCost,
  requireModel,
  room300,
} from "@/lib/articles";
import { modelTitle, topValuePicks } from "@/lib/catalog";
import { formatCadr, formatMoney, formatNumber } from "@/lib/format";
import { DEFAULT_INPUT } from "@/lib/calc";

const HEAD_TO_HEAD = [
  "coway-ap-1523d",
  "levoit-core-400s",
  "levoit-eleva-500x",
  "coway-airmega-halo",
  "winix-c610",
];

export function ValuePicksArticle() {
  const room = room300();
  const picks = topValuePicks(
    room,
    { electricityRate: ARTICLE_RATE, dailyHours: ARTICLE_HOURS },
    5,
  );

  const comparisonRows = HEAD_TO_HEAD.map((slug) => {
    const model = requireModel(slug);
    const cost = catalogCost(model);
    return [
      modelTitle(model),
      formatCadr(model.smokeCadr),
      `${formatNumber(model.annualKwh, 1)} kWh/yr`,
      formatMoney(cost.upfront),
      formatMoney(cost.filters5yr),
      formatMoney(cost.electricity5yr),
      formatMoney(cost.total5yr),
    ];
  });

  const pickRows = picks.map((pick) => [
    modelTitle(pick.model),
    formatCadr(pick.model.smokeCadr),
    formatMoney(pick.cost.upfront),
    formatMoney(pick.cost.total5yr),
    pick.bestValue ? "Best 5-year value" : "Meets target",
  ]);

  const coway = requireModel("coway-ap-1523d");
  const levoit = requireModel("levoit-core-400s");
  const cowayCost = catalogCost(coway);
  const levoitCost = catalogCost(levoit);

  return (
    <div className="article-body">
      <p>
        A 300 sq ft room with {DEFAULT_INPUT.heightFt}-foot ceilings is{" "}
        {formatNumber(room.volumeCuFt)} cubic feet. At the 4.8 ACH allergy
        benchmark it needs at least {formatCadr(room.requiredSmokeCadr)} of
        smoke CADR. The comparison below uses only models already in this
        ENERGY STAR catalog, with the same ${ARTICLE_RATE.toFixed(2)}/kWh and{" "}
        {ARTICLE_HOURS}-hour assumptions as the calculator default.
      </p>

      <h2>Coway and Levoit, side by side</h2>
      <p>
        The{" "}
        <Link href={`/models/${coway.slug}`}>{modelTitle(coway)}</Link> lists{" "}
        {formatCadr(coway.smokeCadr)} of smoke CADR and{" "}
        {formatNumber(coway.annualKwh, 1)} kWh/yr. Its estimated upfront price
        is {formatMoney(cowayCost.upfront)}, and the estimated 5-year total is{" "}
        {formatMoney(cowayCost.total5yr)}. The{" "}
        <Link href={`/models/${levoit.slug}`}>{modelTitle(levoit)}</Link> lists{" "}
        {formatCadr(levoit.smokeCadr)} of smoke CADR and{" "}
        {formatNumber(levoit.annualKwh, 1)} kWh/yr, with an estimated upfront
        price of {formatMoney(levoitCost.upfront)} and a 5-year total of{" "}
        {formatMoney(levoitCost.total5yr)}. Both clear the 192 CFM target. The
        Coway estimate wins on 5-year cost in this catalog because its filter
        interval is longer, even though the Levoit sticker price is lower.
      </p>

      <ArticleTable
        caption="Popular certified models that meet 192 CFM for a 300 sq ft room. CADR and kWh are ENERGY STAR figures; prices are estimates."
        headers={[
          "Model",
          "Smoke CADR",
          "Annual energy",
          "Upfront",
          "5-year filters",
          "5-year electricity",
          "5-year total",
        ]}
        rows={comparisonRows}
      />

      <h2>Top 5-year value picks for 300 sq ft</h2>
      <p>
        Ranking every catalog model that meets the CADR target by estimated
        5-year cost produces the list below. These are the same picks shown on
        the{" "}
        <Link href="/room-size/300-sq-ft">300 sq ft room page</Link>.
      </p>
      <ArticleTable
        caption="Lowest estimated 5-year cost among ENERGY STAR models whose smoke CADR meets the 300 sq ft, 4.8 ACH target."
        headers={["Model", "Smoke CADR", "Upfront", "5-year total", "Fit"]}
        rows={pickRows}
      />

      <p>
        Open the{" "}
        <Link href="/#calculator">calculator</Link> if your ceiling is not 8
        feet, your electricity rate is not $0.16/kWh, or you want a 6.0 ACH
        smoke target. Each model name above links to its ENERGY STAR specs,
        including the{" "}
        <Link href="/models/winix-c610">Winix C610</Link>,{" "}
        <Link href="/models/honeywell-hpa4300b">Honeywell HPA4300B</Link>, and{" "}
        <Link href="/models/levoit-eleva-500x">Levoit Eleva 500X</Link>.
      </p>
    </div>
  );
}
