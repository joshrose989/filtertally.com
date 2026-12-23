import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ModelCostPanel } from "@/components/ModelCostPanel";
import { DATASET, MODELS, getModel, modelTitle } from "@/lib/catalog";
import { formatCadr, formatMoney, formatNumber } from "@/lib/format";

export function generateStaticParams() {
  return MODELS.map((model) => ({ slug: model.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const model = getModel(slug);
  if (!model) return { title: "Model not found" };
  return {
    title: `${modelTitle(model)} CADR and 5-year cost`,
    description: `${modelTitle(model)} smoke CADR ${model.smokeCadr} CFM, ENERGY STAR room size ${model.roomSizeSqFt} sq ft, and estimated 5-year true cost.`,
    alternates: { canonical: `/models/${model.slug}` },
  };
}

export default async function ModelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const model = getModel(slug);
  if (!model) notFound();

  const specs = [
    ["ENERGY STAR ID", String(model.energyStarId)],
    ["ENERGY STAR model number", model.energyStarModelNumber],
    ["Certified room size", `${formatNumber(model.roomSizeSqFt)} sq ft`],
    ["Smoke CADR", formatCadr(model.smokeCadr)],
    ["Dust CADR", formatCadr(model.dustCadr)],
    ["Pollen CADR", formatCadr(model.pollenCadr)],
    ["PM2.5 CADR", model.pm25Cadr ? formatCadr(model.pm25Cadr) : "—"],
    [
      "Smoke CADR / Watt",
      model.smokeCadrPerWatt ? formatNumber(model.smokeCadrPerWatt, 2) : "—",
    ],
    [
      "Integrated energy factor",
      model.integratedEnergyFactor
        ? `${formatNumber(model.integratedEnergyFactor, 1)} CFM/W`
        : "—",
    ],
    ["Annual energy use", `${formatNumber(model.annualKwh, 1)} kWh/yr`],
    ["Ozone", model.ozonePpb === null ? "—" : `${formatNumber(model.ozonePpb, 1)} ppb`],
    ["Filter type", model.filterType ?? "—"],
    ["Automatic mode", model.automaticMode ?? "None listed"],
    ["Most Efficient", model.mostEfficient ? "Yes" : "No"],
    ["Date certified", model.dateCertified],
    ["Estimated street price", formatMoney(model.estimatedStreetPrice)],
    [
      "Estimated filter",
      `${formatMoney(model.estimatedFilterPrice)} every ${model.estimatedFilterMonths} months`,
    ],
  ];

  return (
    <main className="wrap py-10">
      <p className="eyebrow">Model detail</p>
      <h1 className="serif mt-2 text-4xl tracking-tight">{modelTitle(model)}</h1>
      <p className="mt-2 text-muted">
        {model.brand} {model.modelNumber}. Performance figures below are from the
        EPA {DATASET.name} listing. Prices and filter intervals are estimates.
      </p>
      <div className="mt-6">
        <ModelCostPanel model={model} />
      </div>
      <section className="card mt-6 p-5">
        <h2 className="serif text-2xl">ENERGY STAR specifications</h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {specs.map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-paper px-3 py-2">
              <dt className="text-xs font-semibold text-muted">{label}</dt>
              <dd className="mt-1 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-muted">
          <a href={DATASET.url}>View the official ENERGY STAR dataset</a>
          {" · "}
          <Link href="/#calculator">Size a different room</Link>
        </p>
      </section>
    </main>
  );
}
