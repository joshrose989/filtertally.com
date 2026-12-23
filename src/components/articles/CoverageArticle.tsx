import Link from "next/link";
import { ArticleTable } from "@/components/ArticleTable";
import { coverageSqFt, requireModel } from "@/lib/articles";
import { modelTitle } from "@/lib/catalog";
import { formatCadr, formatNumber } from "@/lib/format";

const SLUGS = [
  "levoit-core-400s",
  "levoit-core-600s",
  "winix-c610",
  "coway-airmega-400",
  "blueair-211i-max",
  "honeywell-hpa120",
];

export function CoverageArticle() {
  const rows = SLUGS.map((slug) => {
    const model = requireModel(slug);
    return [
      modelTitle(model),
      formatCadr(model.smokeCadr),
      `${formatNumber(model.roomSizeSqFt)} sq ft`,
      `${formatNumber(coverageSqFt(model.smokeCadr, 1))} sq ft`,
      `${formatNumber(coverageSqFt(model.smokeCadr, 4.8))} sq ft`,
    ];
  });

  const core400 = requireModel("levoit-core-400s");
  const core600 = requireModel("levoit-core-600s");

  return (
    <div className="article-body">
      <p>
        A box that says “covers 1,500 sq ft” is usually describing how often the
        purifier can replace the air in a large room if you only ask for one air
        change per hour. That is a light cleaning rate. AHAM room ratings, and
        the ENERGY STAR certified room size derived from smoke CADR × 1.55, are
        built around about 4.8 air changes per hour in a room with 8-foot
        ceilings.
      </p>
      <p>
        The gap is almost five to one. Coverage at 1 ACH is smoke CADR × 7.5
        square feet. Coverage at 4.8 ACH is smoke CADR × 1.5625 square feet.
        ENERGY STAR’s published room size is the same idea, rounded with the
        1.55 factor.
      </p>

      <h2>The same CADR, two very different rooms</h2>
      <p>
        The{" "}
        <Link href={`/models/${core400.slug}`}>{modelTitle(core400)}</Link> has
        a verified smoke CADR of {formatCadr(core400.smokeCadr)}. At 1 ACH and
        8-foot ceilings that CADR can be stretched across{" "}
        {formatNumber(coverageSqFt(core400.smokeCadr, 1))} sq ft. At the 4.8 ACH
        benchmark it serves{" "}
        {formatNumber(coverageSqFt(core400.smokeCadr, 4.8))} sq ft, in line with
        its ENERGY STAR room size of {formatNumber(core400.roomSizeSqFt)} sq ft.
      </p>
      <p>
        The{" "}
        <Link href={`/models/${core600.slug}`}>{modelTitle(core600)}</Link> is
        the same story at a larger CADR: {formatCadr(core600.smokeCadr)} of
        smoke CADR looks like{" "}
        {formatNumber(coverageSqFt(core600.smokeCadr, 1))} sq ft at 1 ACH, and{" "}
        {formatNumber(coverageSqFt(core600.smokeCadr, 4.8))} sq ft at 4.8 ACH.
      </p>

      <ArticleTable
        caption="1 ACH marketing coverage versus 4.8 ACH room sizing, using smoke CADR from the ENERGY STAR V3.0 catalog. Ceiling height is 8 ft."
        headers={[
          "Model",
          "Smoke CADR",
          "ENERGY STAR room",
          "1 ACH coverage",
          "4.8 ACH coverage",
        ]}
        rows={rows}
      />

      <h2>Why 4.8 ACH is the useful default</h2>
      <p>
        Required smoke CADR = (room volume in cubic feet × target ACH) / 60. A
        300 sq ft room with 8-foot ceilings is 2,400 cubic feet. At 4.8 ACH it
        needs 192 CFM of smoke CADR. At 1 ACH the same room would appear to need
        only 40 CFM, which is why a small unit can be advertised for a room it
        cannot clean at the AHAM rate.
      </p>
      <p>
        Use the{" "}
        <Link href="/#calculator">CADR calculator</Link> with your actual
        ceiling height, or start from the{" "}
        <Link href="/room-size/300-sq-ft">300 sq ft room guide</Link>. For
        allergies and pets, keep the 4.8 ACH preset. For smoke, the calculator’s
        wildfire preset raises the target to 6.0 ACH.
      </p>
      <p>
        Model pages such as the{" "}
        <Link href="/models/winix-c610">Winix C610</Link> and{" "}
        <Link href="/models/blueair-211i-max">Blueair Blue Pure 211i Max</Link>{" "}
        show the ENERGY STAR smoke CADR and an ACH chart so you can see how
        quickly each unit turns over a given floor area.
      </p>
    </div>
  );
}
